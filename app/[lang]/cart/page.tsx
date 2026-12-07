import type { Metadata } from "next";
import CartView from "@/components/CartView";
import { getPublishedProducts } from "@/lib/data/products";
import { getDict } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.cart.title };
}

export default async function CartPage() {
  const t = await getDict();
  const catalog = await getPublishedProducts();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-forest-900">{t.cart.title}</h1>
      <CartView catalog={catalog} />
    </div>
  );
}
