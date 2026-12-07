"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { getDictionary } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n/client";
import {
  CATEGORIES,
  localizeProduct,
  STAGES,
  type Category,
  type GrowthStage,
  type Product,
} from "@/lib/products";

export default function ProductBrowser({ products: all }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const t = getDictionary(locale);

  // 筛选条件放在网址里，方便分享，例如 /zh/products?stage=fruiting
  const category = searchParams.get("category") as Category | null;
  const stage = searchParams.get("stage") as GrowthStage | null;

  function setFilter(key: "category" | "stage", value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const products = all.filter(
    (p) => (!category || p.category === category) && (!stage || p.stages.includes(stage)),
  ).map((p) => localizeProduct(p, locale));

  return (
    <>
      <div className="mt-8 space-y-3">
        <FilterRow
          label={t.products.filterCategory}
          allLabel={t.products.all}
          options={CATEGORIES.map((id) => ({ id, label: t.categories[id] }))}
          value={category}
          onChange={(v) => setFilter("category", v)}
        />
        <FilterRow
          label={t.products.filterStage}
          allLabel={t.products.all}
          options={STAGES.map((id) => ({ id, label: t.stages[id].label }))}
          value={stage}
          onChange={(v) => setFilter("stage", v)}
        />
      </div>

      {products.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-forest-900/20 p-12 text-center text-gray-600">
          {t.products.noMatch}
          <button type="button" className="ml-2 font-semibold text-forest-700 underline" onClick={() => router.replace(pathname)}>
            {t.products.clearFilters}
          </button>
        </div>
      )}
    </>
  );
}

function FilterRow({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string;
  allLabel: string;
  options: { id: string; label: string }[];
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const chip = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition ${
      active ? "bg-forest-800 text-white" : "bg-white text-forest-800 ring-1 ring-forest-900/15 hover:bg-forest-50"
    }`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="min-w-10 pr-1 text-sm font-semibold text-soil">{label}</span>
      <button type="button" className={chip(!value)} onClick={() => onChange(null)}>
        {allLabel}
      </button>
      {options.map((o) => (
        <button key={o.id} type="button" className={chip(value === o.id)} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
