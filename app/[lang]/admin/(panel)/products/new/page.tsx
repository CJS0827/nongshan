import type { Metadata } from "next";
import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/admin";
import { getDictionary, localePath } from "@/lib/i18n";
import { getDict, getLocale } from "@/lib/i18n/server";
import { EMPTY_FORM } from "@/lib/product-form";
import { saveProduct } from "../../../actions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.admin.form.newTitle };
}

export default async function NewProductPage() {
  const locale = await getLocale();
  await requireAdmin(locale);
  const t = getDictionary(locale).admin.form;

  return (
    <>
      <Link href={localePath(locale, "/admin")} className="text-sm font-semibold text-forest-700 hover:underline">
        {t.back}
      </Link>
      <h1 className="mt-3 text-3xl font-bold text-forest-900">{t.newTitle}</h1>
      <ProductForm action={saveProduct.bind(null, locale, null)} initial={EMPTY_FORM} isNew />
    </>
  );
}
