// 读取产品（只在服务器执行）。
// 顾客看到的产品会被缓存；管理员修改产品后会用 updateTag(PRODUCTS_TAG) 立即刷新。
import "server-only";
import { asc } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, schema } from "@/lib/db";
import type { Category, GrowthStage, Product } from "@/lib/products";

export const PRODUCTS_TAG = "products";

type Row = typeof schema.products.$inferSelect;

export function toProduct(row: Row): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category as Category,
    npk: row.npk,
    weight: row.weight,
    price: row.price,
    image: row.image,
    shortDesc: row.shortDesc,
    description: row.description,
    usage: row.usage,
    stages: row.stages as GrowthStage[],
    stock: row.stock,
    featured: row.featured,
    published: row.published,
    sortOrder: row.sortOrder,
  };
}

/** 所有产品（包括隐藏的），按排序 */
export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("days");

  const rows = await db
    .select()
    .from(schema.products)
    .orderBy(asc(schema.products.sortOrder), asc(schema.products.createdAt));
  return rows.map(toProduct);
}

/** 顾客看得到的产品（已上架） */
export async function getPublishedProducts(): Promise<Product[]> {
  return (await getAllProducts()).filter((p) => p.published);
}

export async function getPublishedProduct(id: string): Promise<Product | undefined> {
  return (await getPublishedProducts()).find((p) => p.id === id);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await getPublishedProducts()).filter((p) => p.featured);
}
