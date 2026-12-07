import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import ProductImage from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";
import { getDictionary, localePath } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getPublishedProduct, getPublishedProducts } from "@/lib/data/products";
import { localizeProduct } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

// 在 build 时预先生成每个产品的页面（每种语言都会生成）
// 之后新增的产品会在第一次被访问时生成
export async function generateStaticParams() {
  const products = await getPublishedProducts();
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = await getPublishedProduct(id);
  if (!product) return {};
  const locale = await getLocale();
  return { title: product.name[locale], description: product.shortDesc[locale] };
}

// 产品 ID 来自网址，要放在 Suspense 里读取：
// 这样管理员修改产品、或新增产品后，页面才能在服务器上重新生成（Cache Components 的规定）
export default function ProductPage({ params }: PageProps<"/[lang]/products/[id]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-[36rem] max-w-6xl animate-pulse px-4 py-10 sm:px-6" />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Pick<PageProps<"/[lang]/products/[id]">, "params">) {
  const { id } = await params;
  const raw = await getPublishedProduct(id);
  if (!raw) notFound();

  const locale = await getLocale();
  const t = getDictionary(locale);
  const product = localizeProduct(raw, locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-gray-500">
        <Link href={localePath(locale, "/products")} className="hover:text-forest-700">
          {t.products.title}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-forest-900">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-forest-50">
          <ProductImage src={product.image} alt={product.name} priority sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>

        <div>
          <p className="text-sm font-semibold text-gold-600">{t.categories[product.category]}</p>
          <h1 className="mt-1 text-3xl font-bold text-forest-900">{product.name}</h1>
          <p className="text-soil/80">{product.altName}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {product.npk && (
              <span className="rounded-full bg-forest-100 px-3 py-1 text-sm font-medium text-forest-800">
                NPK {product.npk}
              </span>
            )}
            <span className="rounded-full bg-forest-100 px-3 py-1 text-sm font-medium text-forest-800">
              {product.weight}
            </span>
            {product.stages.map((s) => (
              <span key={s} className="rounded-full bg-gold-100 px-3 py-1 text-sm font-medium text-soil">
                {t.stages[s].label}
              </span>
            ))}
          </div>

          <p className="mt-6 text-3xl font-bold text-forest-800">{formatPrice(product.price)}</p>
          <p className="mt-1 text-sm text-gray-500">
            {product.stock > 0 ? t.products.inStock(product.stock) : t.products.outOfStock}
          </p>

          <div className="mt-6">
            {product.stock > 0 ? (
              <AddToCartButton productId={product.id} />
            ) : (
              <p className="rounded-full bg-gray-100 px-6 py-3 text-center text-gray-500">{t.products.outOfStock}</p>
            )}
          </div>

          <a
            href={whatsappLink(t.products.askMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-full border border-forest-800 px-6 py-3 text-center font-semibold text-forest-800 transition hover:bg-forest-50"
          >
            {t.products.askOnWhatsapp}
          </a>

          <div className="mt-10 space-y-6 border-t border-forest-900/10 pt-8">
            <section>
              <h2 className="font-bold text-forest-900">{t.products.descriptionTitle}</h2>
              <p className="mt-2 leading-relaxed text-gray-700">{product.description}</p>
            </section>
            <section>
              <h2 className="font-bold text-forest-900">{t.products.usageTitle}</h2>
              <ul className="mt-2 space-y-2">
                {product.usage.map((u) => (
                  <li key={u} className="flex gap-2 text-gray-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {u}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-gray-500">{t.products.usageNote}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
