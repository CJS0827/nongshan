// 管理后台「产品表单」的检查规则：把表单内容转换成可以存进数据库的产品资料。
import { z } from "zod";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { CATEGORIES, STAGES, type Product } from "@/lib/products";

const text = (max: number) => z.string().trim().min(1).max(max);

const localized = <T extends z.ZodType>(field: T) =>
  z.object(Object.fromEntries(LOCALES.map((l) => [l, field])) as Record<Locale, T>);

export const productSchema = z.object({
  id: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category: z.enum(CATEGORIES),
  npk: z
    .string()
    .trim()
    .max(40)
    .transform((v) => v || null),
  // 表单填 RM（例如 85 或 85.50），数据库存「仙」
  price: z
    .string()
    .trim()
    .regex(/^\d{1,6}(\.\d{1,2})?$/)
    .transform((v) => Math.round(Number(v) * 100)),
  stock: z.coerce.number().int().min(0).max(1_000_000),
  sortOrder: z.coerce.number().int().min(-10_000).max(10_000),
  // 空白 = 没有照片；否则是 Vercel Blob 网址、/products/... 路径，或其他 https:// 图片网址
  image: z
    .string()
    .trim()
    .max(500)
    .regex(/^(|\/[\w\-./]+|https:\/\/\S+)$/)
    .transform((v) => v || null),
  stages: z.array(z.enum(STAGES)),
  featured: z.boolean(),
  published: z.boolean(),
  name: localized(text(120)),
  weight: localized(text(60)),
  shortDesc: localized(text(300)),
  description: localized(text(3000)),
  usage: localized(z.array(z.string().trim().min(1).max(300)).min(1).max(20)),
});

/** 表单栏位名称，例如 name.zh、usage.en */
export type FieldName = string;

/** 把 FormData 转成要检查的资料 */
export function readProductForm(form: FormData) {
  const str = (key: string) => String(form.get(key) ?? "");
  const perLocale = (key: string) => Object.fromEntries(LOCALES.map((l) => [l, str(`${key}.${l}`)]));
  const lines = (value: string) =>
    value
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

  return {
    id: str("id"),
    category: str("category"),
    npk: str("npk"),
    price: str("price"),
    stock: str("stock"),
    sortOrder: str("sortOrder"),
    image: str("image"),
    stages: form.getAll("stages").map(String),
    featured: form.get("featured") === "on",
    published: form.get("published") === "on",
    name: perLocale("name"),
    weight: perLocale("weight"),
    shortDesc: perLocale("shortDesc"),
    description: perLocale("description"),
    usage: Object.fromEntries(LOCALES.map((l) => [l, lines(str(`usage.${l}`))])),
  };
}

export type ProductInput = z.output<typeof productSchema>;

/** 表单要显示的值（新增 = 空白；编辑 = 产品现有资料；出错 = 刚才填的内容） */
export type ProductFormValues = ReturnType<typeof readProductForm>;

export function productToFormValues(p: Product): ProductFormValues {
  return {
    id: p.id,
    category: p.category,
    npk: p.npk ?? "",
    price: (p.price / 100).toFixed(2),
    stock: String(p.stock),
    sortOrder: String(p.sortOrder),
    image: p.image ?? "",
    stages: p.stages,
    featured: p.featured,
    published: p.published,
    name: p.name,
    weight: p.weight,
    shortDesc: p.shortDesc,
    description: p.description,
    usage: p.usage,
  };
}

export const EMPTY_FORM: ProductFormValues = {
  id: "",
  category: "organic",
  npk: "",
  price: "",
  stock: "0",
  sortOrder: "0",
  image: "",
  stages: [],
  featured: false,
  published: true,
  name: { zh: "", en: "", ms: "" },
  weight: { zh: "", en: "", ms: "" },
  shortDesc: { zh: "", en: "", ms: "" },
  description: { zh: "", en: "", ms: "" },
  usage: { zh: [], en: [], ms: [] },
};
