import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/admin";
import { getAllProducts } from "@/lib/data/products";
import { getDictionary, localePath } from "@/lib/i18n";
import { getDict, getLocale } from "@/lib/i18n/server";
import { productToFormValues } from "@/lib/product-form";
import { saveProduct } from "../../../actions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.admin.form.editTitle };
}

export default async function EditProductPage({ params }: PageProps<"/[lang]/admin/products/[id]">) {
  const locale = await getLocale();
  await requireAdmin(locale);
  const { id } = await params;
  const product = (await getAllProducts()).find((p) => p.id === id);
  if (!product) notFound();
  const t = getDictionary(locale).admin.form;

  return (
    <>
      <Link href={localePath(locale, "/admin")} className="text-sm font-semibold text-forest-700 hover:underline">
        {t.back}
      </Link>
      <h1 className="mt-3 text-3xl font-bold text-forest-900">{t.editTitle}</h1>
      <p className="mt-1 font-mono text-sm text-gray-500">{product.id}</p>
      <ProductForm
        action={saveProduct.bind(null, locale, product.id)}
        initial={productToFormValues(product)}
        isNew={false}
      />
    </>
  );
}
