"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  getDictionary,
  LOCALE_NAMES,
  LOCALE_SHORT,
  LOCALES,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";
import { saveLocale, useLocale } from "@/lib/i18n/client";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // 点菜单外面或按 Esc 关闭
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(e: React.MouseEvent, next: Locale) {
    e.preventDefault();
    setOpen(false);
    saveLocale(next);
    // 保留网址里的筛选条件，例如 ?stage=fruiting
    router.push(switchLocalePath(pathname, next) + window.location.search);
  }

  return (
    <div ref={ref} className="relative">
      <SwitcherButton open={open} onClick={() => setOpen((o) => !o)} />

      {open && (
        <ul
          role="menu"
          className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-2xl border border-forest-900/10 bg-white py-1 shadow-lg"
        >
          {LOCALES.map((l) => (
            <li key={l} role="none">
              <Link
                role="menuitem"
                href={switchLocalePath(pathname, l)}
                hrefLang={l}
                lang={l}
                onClick={(e) => choose(e, l)}
                aria-current={l === locale ? "true" : undefined}
                className={`flex items-center justify-between px-4 py-2.5 text-sm transition hover:bg-forest-50 ${
                  l === locale ? "font-semibold text-forest-900" : "text-forest-800"
                }`}
              >
                {LOCALE_NAMES[l]}
                {l === locale && <span className="text-gold-600">✓</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** 语言按钮本身（不需要网址，所以也用作加载中的占位） */
function SwitcherButton({ open = false, onClick }: { open?: boolean; onClick?: () => void }) {
  const locale = useLocale();
  const t = getDictionary(locale).nav;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-label={t.language}
      className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-forest-800 ring-1 ring-forest-900/15 transition hover:bg-forest-50"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
      {LOCALE_SHORT[locale]}
    </button>
  );
}

LanguageSwitcher.Button = SwitcherButton;
