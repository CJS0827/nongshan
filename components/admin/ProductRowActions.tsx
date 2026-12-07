"use client";

import Link from "next/link";
import { useTransition } from "react";
import { deleteProduct, setProductPublished } from "@/app/[lang]/admin/actions";
import { getDictionary, localePath } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n/client";

export default function ProductRowActions({ id, name, published }: { id: string; name: string; published: boolean }) {
  const locale = useLocale();
  const t = getDictionary(locale).admin.list;
  const [pending, startTransition] = useTransition();

  const btn = "rounded-full px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50";

  return (
    <div className="flex justify-end gap-1.5">
      <Link
        href={localePath(locale, `/admin/products/${id}`)}
        className={`${btn} bg-forest-800 text-white hover:bg-forest-700`}
      >
        {t.edit}
      </Link>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => setProductPublished(locale, id, !published))}
        className={`${btn} text-forest-800 ring-1 ring-forest-900/20 hover:bg-forest-50`}
      >
        {published ? t.hide : t.show}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (confirm(t.confirmDelete(name))) startTransition(() => deleteProduct(locale, id));
        }}
        className={`${btn} text-red-700 ring-1 ring-red-200 hover:bg-red-50`}
      >
        {t.delete}
      </button>
    </div>
  );
}
