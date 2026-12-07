// 把示例产品放进数据库：npm run db:seed
// 已经存在的产品（相同 id）不会被覆盖，所以重复执行也安全。
import { config } from "dotenv";
config({ path: ".env.local" });

async function main() {
  const { db, schema, pool } = await import("../lib/db");
  const { SAMPLE_PRODUCTS } = await import("../lib/db/seed-data");

  const rows = SAMPLE_PRODUCTS.map((p, i) => ({
    ...p,
    npk: p.npk ?? null,
    featured: p.featured ?? false,
    published: true,
    sortOrder: (i + 1) * 10,
  }));

  const inserted = await db
    .insert(schema.products)
    .values(rows)
    .onConflictDoNothing({ target: schema.products.id })
    .returning({ id: schema.products.id });

  console.log(`✓ 新增 ${inserted.length} 款产品（${rows.length - inserted.length} 款已存在，跳过）`);
  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
