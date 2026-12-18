// 产品的类型和共用工具（浏览器和服务器都会用到，这里不能连数据库）。
// 产品资料本身存在 Neon 数据库，读取在 lib/data/products.ts，修改在管理后台。

import type { Locale } from "@/lib/i18n/config";

export type Category = "organic" | "compound" | "trace" | "regulator" | "fungicide" | "insecticide" | "adjuvant";

export type GrowthStage = "young" | "pre-flower" | "fruiting" | "post-harvest";

export const CATEGORIES: Category[] = ["organic", "compound", "trace", "regulator", "fungicide", "insecticide", "adjuvant"];

export const STAGES: GrowthStage[] = ["young", "pre-flower", "fruiting", "post-harvest"];

/** 一段文字的两种语言版本 */
type Text = Record<Locale, string>;

export type Product = {
  id: string; // 网址用的 id，例如 /zh/products/organic-durian-25kg
  name: Text;
  category: Category;
  npk: string | null; // 例如 "15-15-15"
  weight: Text; // 包装规格
  price: number; // 单位：仙（RM85.00 = 8500）
  image: string | null; // Vercel Blob 网址、public/ 里的路径，或 null（没有照片）
  shortDesc: Text;
  description: Text;
  usage: Record<Locale, string[]>;
  stages: GrowthStage[];
  stock: number;
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

/** 某个语言下的产品（文字已经换成该语言） */
export type LocalizedProduct = Omit<Product, "name" | "weight" | "shortDesc" | "description" | "usage"> & {
  name: string;
  /** 副标题：英文名；英文页面则显示中文名 */
  altName: string;
  weight: string;
  shortDesc: string;
  description: string;
  usage: string[];
};

export function localizeProduct(product: Product, locale: Locale): LocalizedProduct {
  return {
    ...product,
    name: product.name[locale],
    altName: locale === "en" ? product.name.zh : product.name.en,
    weight: product.weight[locale],
    shortDesc: product.shortDesc[locale],
    description: product.description[locale],
    usage: product.usage[locale],
  };
}

/** 管理后台上传的照片存在 Vercel Blob，网址像 https://xxxx.public.blob.vercel-storage.com/products/... */
const BLOB_HOST = /^[a-z0-9]+\.public\.blob\.vercel-storage\.com$/i;

export function isBlobUrl(src: string): boolean {
  try {
    const url = new URL(src);
    return url.protocol === "https:" && BLOB_HOST.test(url.hostname);
  } catch {
    return false;
  }
}

/**
 * 其他网站的图片不经过 Next.js 图片优化（那些网域没有写在 next.config 的 remotePatterns 里）。
 * public/ 里的图片和 Vercel Blob 的照片都会被优化。
 */
export function isUnoptimizedImage(src: string): boolean {
  return /^https?:\/\//.test(src) && !isBlobUrl(src);
}
