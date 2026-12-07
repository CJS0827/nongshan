import type { Metadata } from "next";
import { Suspense } from "react";
import ProductBrowser from "@/components/ProductBrowser";
import { getPublishedProducts } from "@/lib/data/products";
import { getDict } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.products.title };
}

export default async function ProductsPage() {
  const t = await getDict();
  const products = await getPublishedProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-forest-900">{t.products.title}</h1>
      <p className="mt-1 text-gray-600">{t.products.subtitle}</p>
      {/* ProductBrowser 会读取网址里的 ?stage= 参数，所以放在 Suspense 里 */}
      <Suspense fallback={<div className="mt-8 h-96 animate-pulse rounded-2xl bg-forest-50" />}>
        <ProductBrowser products={products} />
      </Suspense>
    </div>
  );
}
