// 数据库连接。连接网址放在 .env.local 的 DATABASE_URL（Neon 控制台里复制）。
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("缺少 DATABASE_URL：请在 .env.local 填上 Neon 的连接网址（参考 .env.example）");
}

// 开发时代码热更新会重复执行这个文件，所以把连接池存起来重复使用
const globalForDb = globalThis as unknown as { pgPool?: Pool };
const pool = globalForDb.pgPool ?? new Pool({ connectionString, max: Number(process.env.DATABASE_POOL_MAX ?? 5) });
if (process.env.NODE_ENV !== "production") globalForDb.pgPool = pool;

export const db = drizzle(pool, { schema });
export { pool, schema };
