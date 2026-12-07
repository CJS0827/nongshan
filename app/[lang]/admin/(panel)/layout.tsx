import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { requireAdmin } from "@/lib/admin";
import { getDictionary, localePath } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { logout } from "../actions";

// 管理后台（除了登录页）都要先登录。
// 读取 session 必须在请求时进行，所以放在 Suspense 里面（Cache Components 的规定）。
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="mx-auto h-96 max-w-6xl animate-pulse px-4 py-10 sm:px-6" />}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}

async function Panel({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const admin = await requireAdmin(locale);
  const t = getDictionary(locale).admin.bar;

  return (
    <>
      <div className="border-b border-forest-900/10 bg-forest-900 text-forest-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm sm:px-6">
          <div className="flex items-center gap-3">
            <Link href={localePath(locale, "/admin")} className="font-bold text-gold-400">
              {t.title}
            </Link>
            <span className="hidden text-forest-100/70 sm:inline">{t.signedInAs(admin.name || admin.email)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href={localePath(locale)} className="rounded-full px-3 py-1.5 hover:bg-white/10">
              {t.viewSite}
            </Link>
            <form action={logout.bind(null, locale)}>
              <button type="submit" className="rounded-full px-3 py-1.5 ring-1 ring-white/25 hover:bg-white/10">
                {t.logout}
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</div>
    </>
  );
}
