import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import ProductImage from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import type { LocalizedProduct } from "@/lib/products";

// 首页（服务器组件）和产品列表（客户端组件）都会用到，所以语言用 props 传进来
export default function ProductCard({ product, locale }: { product: LocalizedProduct; locale: Locale }) {
  const t = getDictionary(locale);
  const href = localePath(locale, `/products/${product.id}`);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={href} className="relative block aspect-square bg-forest-50">
        <ProductImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-forest-800">
          {t.categories[product.category]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={href}>
          <h3 className="font-bold text-forest-900 group-hover:text-forest-700">{product.name}</h3>
          <p className="text-xs text-soil/80">{product.altName}</p>
        </Link>
        <p className="mt-2 flex-1 text-sm text-gray-600">{product.shortDesc}</p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-forest-800">{formatPrice(product.price)}</p>
            <p className="text-xs text-gray-500">{product.weight}</p>
          </div>
          <AddToCartButton productId={product.id} compact />
        </div>
      </div>
    </article>
  );
}
