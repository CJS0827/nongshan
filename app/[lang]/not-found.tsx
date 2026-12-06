import Link from "next/link";
import { getDictionary, hasLocale, localePath, DEFAULT_LOCALE } from "@/lib/i18n";
import { lang } from "next/root-params";

export default async function NotFound() {
  const current = await lang();
  const locale = hasLocale(current) ? current : DEFAULT_LOCALE;
  const t = getDictionary(locale).notFound;

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="text-6xl font-bold text-gold-500">404</p>
      <h1 className="mt-4 text-2xl font-bold text-forest-900">{t.title}</h1>
      <p className="mt-2 text-gray-600">{t.body}</p>
      <Link
        href={localePath(locale)}
        className="mt-8 inline-block rounded-full bg-forest-800 px-7 py-3 font-semibold text-white transition hover:bg-forest-700"
      >
        {t.home}
      </Link>
    </div>
  );
}
