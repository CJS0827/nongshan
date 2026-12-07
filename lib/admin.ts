// 检查是不是已登录的管理员（只在服务器执行）。
// 每个管理页面和每个 Server Action 都要调用，不能只靠页面隐藏按钮。
import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/lib/auth";
import { localePath, type Locale } from "@/lib/i18n";

export type Admin = { id: string; name: string; email: string };

/** 同一次请求里多次调用只查一次数据库 */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.role !== "admin") return null;
  const { id, name, email } = session.user;
  return { id, name, email };
});

/** 不是管理员就跳到登录页 */
export async function requireAdmin(locale: Locale): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect(localePath(locale, "/admin/login"));
  return admin;
}
