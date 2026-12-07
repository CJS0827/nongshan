"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useCart } from "@/lib/cart";
import { getDictionary, localePath } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n/client";
import { SITE } from "@/lib/site";

export default function Navbar() {
  const locale = useLocale();
  const t = getDictionary(locale);
  const { count } = useCart();

  const home = localePath(locale);
  const links = [
    // 手机上 logo 就能回首页，所以“首页”只在大屏幕显示，留位置给语言按钮
    { href: home, label: t.nav.home, className: "hidden sm:block" },
    { href: localePath(locale, "/products"), label: t.nav.products, className: "" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-forest-900/10 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link href={home} className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-800 text-sm font-bold text-gold-400">
            JR
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block font-bold text-forest-900">{SITE.name}</span>
            <span className="hidden truncate text-xs text-soil sm:block">{t.site.tagline}</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          {/* 网址要到请求时才知道的页面（例如管理后台），先显示没有高亮的版本 */}
          <Suspense fallback={<NavLinks links={links} home={home} pathname={null} />}>
            <ActiveNavLinks links={links} home={home} />
          </Suspense>

          <Suspense fallback={<LanguageSwitcher.Button />}>
            <LanguageSwitcher />
          </Suspense>

          <Link
            href={localePath(locale, "/cart")}
            className="relative ml-1 flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-700"
            aria-label={t.nav.cartAria(count)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.3" />
              <circle cx="17" cy="20" r="1.3" />
            </svg>
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-500 px-1 text-xs font-bold text-forest-900">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}

type NavLink = { href: string; label: string; className: string };

function ActiveNavLinks(props: { links: NavLink[]; home: string }) {
  return <NavLinks {...props} pathname={usePathname()} />;
}

function NavLinks({ links, home, pathname }: { links: NavLink[]; home: string; pathname: string | null }) {
  return links.map((link) => {
    const active = pathname !== null && (link.href === home ? pathname === home : pathname.startsWith(link.href));
    return (
      <Link
        key={link.href}
        href={link.href}
        className={`${link.className} rounded-full px-3 py-2 text-sm font-medium transition ${
          active ? "bg-forest-100 text-forest-900" : "text-forest-800 hover:bg-forest-50"
        }`}
      >
        {link.label}
      </Link>
    );
  });
}
