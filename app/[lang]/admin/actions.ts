"use server";

// 管理后台的所有操作。每个操作开头都会重新检查管理员身份，
// 因为 Server Action 可以被直接调用，不能只靠页面上有没有按钮。
import { eq } from "drizzle-orm";
import { APIError } from "better-auth/api";
import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { auth } from "@/lib/auth";
import { deleteBlobPhoto } from "@/lib/blob";
import { PRODUCTS_TAG } from "@/lib/data/products";
import { db, schema } from "@/lib/db";
import { DEFAULT_LOCALE, getDictionary, hasLocale, localePath, type Locale } from "@/lib/i18n";
import { productSchema, readProductForm, type ProductFormValues } from "@/lib/product-form";

function toLocale(value: string): Locale {
  return hasLocale(value) ? value : DEFAULT_LOCALE;
}

// ───────────── 登录 / 登出 ─────────────

export type LoginState = { error?: string; email?: string };

export async function login(lang: string, _prev: LoginState, form: FormData): Promise<LoginState> {
  const locale = toLocale(lang);
  const t = getDictionary(locale).admin.login;
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");

  try {
    const result = await auth.api.signInEmail({
      body: { email, password, rememberMe: true },
      headers: await headers(),
    });
    if (result.user.role !== "admin") {
      // 有帐号但不是管理员：马上登出
      await auth.api.signOut({ headers: await headers() });
      return { error: t.notAdmin, email };
    }
  } catch (error) {
    if (error instanceof APIError && error.status === "TOO_MANY_REQUESTS") return { error: t.tooMany, email };
    if (error instanceof APIError) return { error: t.invalid, email };
    throw error;
  }

  redirect(localePath(locale, "/admin"));
}

export async function logout(lang: string) {
  await auth.api.signOut({ headers: await headers() });
  redirect(localePath(toLocale(lang), "/admin/login"));
}

// ───────────── 产品 ─────────────

/** 产品改了之后，让所有显示产品的页面（首页、列表、产品页、购物车）重新生成 */
function refreshProductPages() {
  updateTag(PRODUCTS_TAG);
  revalidatePath("/[lang]", "layout");
}

export type ProductFormState = {
  error?: string;
  /** 出错的栏位，例如 ["price", "name.en"] */
  invalid?: string[];
  /** 出错时保留刚才填的内容 */
  values?: ProductFormValues;
  /** 每次提交加一，让表单用新的值重新显示 */
  attempt?: number;
};

/** existingId = null 表示新增；否则是编辑该产品 */
export async function saveProduct(
  lang: string,
  existingId: string | null,
  prev: ProductFormState,
  form: FormData,
): Promise<ProductFormState> {
  const locale = toLocale(lang);
  await requireAdmin(locale);
  const t = getDictionary(locale).admin.form;

  const values = readProductForm(form);
  if (existingId) values.id = existingId; // 产品 ID 建立后不能改
  const attempt = (prev.attempt ?? 0) + 1;

  const parsed = productSchema.safeParse(values);
  if (!parsed.success) {
    const invalid = [...new Set(parsed.error.issues.map((i) => i.path.slice(0, 2).join(".")))];
    return { error: t.fixErrors, invalid, values, attempt };
  }

  const data = parsed.data;
  let replacedImage: string | null = null; // 换掉或移除的旧照片，保存成功后从 Blob 删除
  try {
    if (existingId) {
      const { id: _ignored, ...changes } = data; // eslint-disable-line @typescript-eslint/no-unused-vars
      const [old] = await db
        .select({ image: schema.products.image })
        .from(schema.products)
        .where(eq(schema.products.id, existingId));
      if (!old) return { error: t.failed, values, attempt };
      await db.update(schema.products).set(changes).where(eq(schema.products.id, existingId));
      if (old.image !== data.image) replacedImage = old.image;
    } else {
      const inserted = await db
        .insert(schema.products)
        .values(data)
        .onConflictDoNothing({ target: schema.products.id })
        .returning({ id: schema.products.id });
      if (inserted.length === 0) return { error: t.idTaken, invalid: ["id"], values, attempt };
    }
  } catch (error) {
    console.error("saveProduct failed", error);
    return { error: t.failed, values, attempt };
  }

  await deleteBlobPhoto(replacedImage);
  refreshProductPages();
  redirect(localePath(locale, "/admin"));
}

export async function setProductPublished(lang: string, id: string, published: boolean) {
  await requireAdmin(toLocale(lang));
  await db.update(schema.products).set({ published }).where(eq(schema.products.id, id));
  refreshProductPages();
}

export async function deleteProduct(lang: string, id: string) {
  await requireAdmin(toLocale(lang));
  const deleted = await db
    .delete(schema.products)
    .where(eq(schema.products.id, id))
    .returning({ image: schema.products.image });
  await deleteBlobPhoto(deleted[0]?.image);
  refreshProductPages();
}
