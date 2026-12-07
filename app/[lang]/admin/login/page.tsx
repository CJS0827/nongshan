import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";
import { getDict, getLocale } from "@/lib/i18n/server";
import { login } from "../actions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.admin.login.title };
}

// 登录页不检查 session（静态页面）；已登录的人进 /admin 会直接看到后台
export default async function AdminLoginPage() {
  const locale = await getLocale();
  const t = (await getDict()).admin.login;

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <div className="rounded-3xl border border-forest-900/10 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-forest-900">{t.title}</h1>
        <p className="mt-1 text-sm text-gray-600">{t.subtitle}</p>
        <LoginForm action={login.bind(null, locale)} />
      </div>
    </div>
  );
}
