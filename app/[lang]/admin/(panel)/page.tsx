import type { Metadata } from "next";
import Link from "next/link";
import ProductRowActions from "@/components/admin/ProductRowActions";
import ProductImage from "@/components/ProductImage";
import { requireAdmin } from "@/lib/admin";
import { getAllProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/format";
import { getDictionary, localePath } from "@/lib/i18n";
import { getDict, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.admin.list.title };
}

export default async function AdminProductsPage() {
  const locale = await getLocale();
  await requireAdmin(locale);
  const t = getDictionary(locale);
  const products = await getAllProducts();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-forest-900">{t.admin.list.title}</h1>
          <p className="mt-1 text-gray-600">{t.admin.list.count(products.length)}</p>
        </div>
        <Link
          href={localePath(locale, "/admin/products/new")}
          className="rounded-full bg-gold-500 px-6 py-2.5 font-semibold text-forest-900 transition hover:bg-gold-400"
        >
          + {t.admin.list.add}
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-forest-900/20 bg-white p-12 text-center text-gray-600">
          {t.admin.list.empty}
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-forest-900/10 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-forest-900/10 bg-forest-50 text-xs uppercase tracking-wide text-soil">
              <tr>
                <th className="px-4 py-3 font-semibold">{t.admin.list.product}</th>
                <th className="px-4 py-3 font-semibold">{t.admin.list.price}</th>
                <th className="px-4 py-3 font-semibold">{t.admin.list.stock}</th>
                <th className="px-4 py-3 font-semibold">{t.admin.list.status}</th>
                <th className="px-4 py-3 text-right font-semibold">{t.admin.list.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-900/10">
              {products.map((p) => (
                <tr key={p.id} className={p.published ? "" : "bg-gray-50 text-gray-500"}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-forest-50">
                        <ProductImage src={p.image} alt="" sizes="48px" />
                      </div>
                      <div>
                        <p className="font-semibold text-forest-900">{p.name[locale]}</p>
                        <p className="text-xs text-gray-500">
                          {p.id} · {t.categories[p.category]}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium">{formatPrice(p.price)}</td>
                  <td className={`px-4 py-3 ${p.stock === 0 ? "font-semibold text-red-700" : ""}`}>{p.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          p.published ? "bg-forest-100 text-forest-800" : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {p.published ? t.admin.list.published : t.admin.list.hidden}
                      </span>
                      {p.featured && (
                        <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-medium text-soil">
                          {t.admin.list.featured}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <ProductRowActions id={p.id} name={p.name[locale]} published={p.published} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
