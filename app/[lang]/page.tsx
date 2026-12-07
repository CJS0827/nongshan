import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getDictionary, localePath } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getFeaturedProducts, getPublishedProducts } from "@/lib/data/products";
import { localizeProduct, STAGES } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

export default async function Home() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const [featuredRaw, all] = await Promise.all([getFeaturedProducts(), getPublishedProducts()]);
  const featured = featuredRaw.map((p) => localizeProduct(p, locale));

  return (
    <>
      {/* 主视觉 */}
      <section className="relative overflow-hidden bg-forest-900 text-white">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-forest-600/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="inline-block rounded-full bg-gold-500/15 px-4 py-1 text-sm font-medium text-gold-400">
            {t.site.tagline}
          </p>
          <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            {t.home.heroLine1}
            <br />
            <span className="text-gold-400">{t.home.heroLine2}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-forest-100/90">{t.site.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localePath(locale, "/products")}
              className="rounded-full bg-gold-500 px-7 py-3 font-semibold text-forest-900 transition hover:bg-gold-400"
            >
              {t.home.viewProducts}
            </Link>
            <a
              href={whatsappLink(t.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:bg-white/10"
            >
              {t.whatsapp.consult}
            </a>
          </div>
        </div>
      </section>

      {/* 卖点 */}
      <section className="border-b border-forest-900/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
          {t.home.features.map((f) => (
            <div key={f.title} className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold-500" />
              <div>
                <p className="font-semibold text-forest-900">{f.title}</p>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 热卖产品 */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-forest-900 sm:text-3xl">{t.home.featuredTitle}</h2>
            <p className="mt-1 text-gray-600">{t.home.featuredSubtitle}</p>
          </div>
          <Link
            href={localePath(locale, "/products")}
            className="shrink-0 text-sm font-semibold text-forest-700 hover:underline"
          >
            {t.home.viewAll(all.length)}
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} />
          ))}
        </div>
      </section>

      {/* 按生长阶段选肥 */}
      <section className="bg-forest-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-forest-900 sm:text-3xl">{t.home.stagesTitle}</h2>
          <p className="mt-1 text-gray-600">{t.home.stagesSubtitle}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((id, i) => (
              <Link
                key={id}
                href={localePath(locale, `/products?stage=${id}`)}
                className="group rounded-2xl border border-forest-900/10 bg-white p-6 transition hover:border-gold-500 hover:shadow-md"
              >
                <span className="text-sm font-bold text-gold-600">0{i + 1}</span>
                <p className="mt-2 text-lg font-bold text-forest-900">{t.stages[id].label}</p>
                <p className="mt-1 text-sm text-gray-600">{t.stages[id].desc}</p>
                <p className="mt-4 text-sm font-semibold text-forest-700 group-hover:underline">
                  {t.home.viewStageProducts}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 咨询 */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gold-100 p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2 className="text-2xl font-bold text-forest-900">{t.home.consultTitle}</h2>
            <p className="mt-2 text-gray-700">{t.home.consultSubtitle}</p>
          </div>
          <a
            href={whatsappLink(t.home.consultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-forest-800 px-7 py-3 font-semibold text-white transition hover:bg-forest-700"
          >
            {t.whatsapp.consult}
          </a>
        </div>
      </section>
    </>
  );
}
