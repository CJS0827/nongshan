"use client";

import Link from "next/link";
import { useEffect } from "react";
import { QuantityInput } from "@/components/AddToCartButton";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { getDictionary, localePath } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n/client";
import type { Product } from "@/lib/products";

export default function CartView({ catalog }: { catalog: Product[] }) {
  const locale = useLocale();
  const t = getDictionary(locale).cart;
  const { lines, subtotal, setQty, remove, prune } = useCart(catalog);

  // 产品已下架或删除的话，从购物车移除
  useEffect(() => {
    prune(new Set(catalog.map((p) => p.id)));
  }, [catalog, prune]);

  if (lines.length === 0) {
    return (
      <div className="mt-8 rounded-3xl border border-dashed border-forest-900/20 bg-white p-12 text-center">
        <p className="text-lg font-semibold text-forest-900">{t.emptyTitle}</p>
        <p className="mt-1 text-gray-600">{t.emptySubtitle}</p>
        <Link
          href={localePath(locale, "/products")}
          className="mt-6 inline-block rounded-full bg-gold-500 px-7 py-3 font-semibold text-forest-900 transition hover:bg-gold-400"
        >
          {t.browse}
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
      <ul className="divide-y divide-forest-900/10 rounded-3xl border border-forest-900/10 bg-white">
        {lines.map(({ id, qty, product, lineTotal }) => {
          const href = localePath(locale, `/products/${id}`);
          const name = product.name[locale];
          return (
            <li key={id} className="flex gap-4 p-4 sm:p-6">
              <Link href={href} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-forest-50">
                <ProductImage src={product.image} alt={name} sizes="96px" />
              </Link>
              <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <Link href={href} className="font-bold text-forest-900 hover:text-forest-700">
                    {name}
                  </Link>
                  <p className="text-sm text-gray-500">
                    {product.weight[locale]} · {formatPrice(product.price)}
                  </p>
                  <button type="button" onClick={() => remove(id)} className="mt-1 text-sm text-red-700 hover:underline">
                    {t.remove}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <QuantityInput value={qty} onChange={(q) => setQty(id, q)} />
                  <p className="w-28 text-right font-bold text-forest-800">{formatPrice(lineTotal)}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="h-fit rounded-3xl border border-forest-900/10 bg-white p-6 lg:sticky lg:top-24">
        <h2 className="font-bold text-forest-900">{t.summary}</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-gray-600">{t.items(lines.reduce((n, l) => n + l.qty, 0))}</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-gray-600">{t.shipping}</dt>
            <dd className="text-right text-gray-500">{t.shippingAtCheckout}</dd>
          </div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-forest-900/10 pt-4 text-lg font-bold text-forest-900">
          <span>{t.subtotal}</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        {/* 阶段 2：这里改成调用 /api/checkout，跳转到 Stripe 付款页 */}
        <Link
          href={localePath(locale, "/checkout")}
          className="mt-6 block rounded-full bg-gold-500 px-6 py-3 text-center font-semibold text-forest-900 transition hover:bg-gold-400"
        >
          {t.checkout}
        </Link>
        <Link
          href={localePath(locale, "/products")}
          className="mt-3 block text-center text-sm font-semibold text-forest-700 hover:underline"
        >
          {t.continueShopping}
        </Link>
      </aside>
    </div>
  );
}
