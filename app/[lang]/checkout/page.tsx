import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, localePath } from "@/lib/i18n";
import { getDict, getLocale } from "@/lib/i18n/server";
import { whatsappLink } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.checkout.title };
}

// 阶段 2 会把这里换成 Stripe Checkout
export default async function CheckoutPage() {
  const locale = await getLocale();
  const t = getDictionary(locale).checkout;

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="inline-block rounded-full bg-gold-100 px-4 py-1 text-sm font-semibold text-soil">{t.badge}</p>
      <h1 className="mt-4 text-3xl font-bold text-forest-900">{t.heading}</h1>
      <p className="mt-3 text-gray-600">{t.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={whatsappLink(t.orderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-forest-800 px-7 py-3 font-semibold text-white transition hover:bg-forest-700"
        >
          {t.orderOnWhatsapp}
        </a>
        <Link
          href={localePath(locale, "/cart")}
          className="rounded-full border border-forest-800 px-7 py-3 font-semibold text-forest-800 transition hover:bg-forest-50"
        >
          {t.backToCart}
        </Link>
      </div>
    </div>
  );
}
