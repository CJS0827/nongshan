// 数据库表结构（Drizzle ORM）。改了这里之后要运行：
//   npm run db:generate   生成迁移文件（drizzle/ 文件夹）
//   npm run db:migrate    把改动套用到 Neon 数据库
import { boolean, index, integer, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { Locale } from "@/lib/i18n/config";

/** 一段文字的两种语言版本 */
export type LocalizedText = Record<Locale, string>;

// ───────────── 产品 ─────────────

export const products = pgTable("products", {
  id: text("id").primaryKey(), // 网址用的 id，例如 organic-durian-25kg（建立后不能改）
  category: text("category").notNull(), // organic | compound | trace | regulator | fungicide | insecticide | adjuvant
  npk: text("npk"), // 例如 "15-15-15"，可留空
  price: integer("price").notNull(), // 单位：仙（RM85.00 = 8500）
  stock: integer("stock").notNull().default(0),
  image: text("image"), // Vercel Blob 网址或 /products/foliar.png；null = 没有照片
  stages: text("stages").array().notNull().default([]), // young | pre-flower | fruiting | post-harvest
  name: jsonb("name").$type<LocalizedText>().notNull(),
  weight: jsonb("weight").$type<LocalizedText>().notNull(),
  shortDesc: jsonb("short_desc").$type<LocalizedText>().notNull(),
  description: jsonb("description").$type<LocalizedText>().notNull(),
  usage: jsonb("usage").$type<Record<Locale, string[]>>().notNull(),
  featured: boolean("featured").notNull().default(false), // 显示在首页「热卖产品」
  published: boolean("published").notNull().default(true), // false = 隐藏，顾客看不到
  sortOrder: integer("sort_order").notNull().default(0), // 数字小的排前面
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

// ───────────── 登录（Better Auth 需要的表） ─────────────

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").notNull().default("user"), // "admin" 才能进入管理后台
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .$onUpdate(() => new Date()),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"), // 已加密的密码，不是明文
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);
