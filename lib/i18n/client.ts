"use client";

// 客户端组件用：当前语言由 app/[lang]/layout.tsx 通过 LocaleProvider 传进来。
// （不用 useParams 读网址，因为那样遇到 /admin/products/[id] 这种网址会无法预先生成页面）
import { createContext, createElement, use, type ReactNode } from "react";
import { DEFAULT_LOCALE, getDictionary, LOCALE_COOKIE, type Locale } from "./index";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return createElement(LocaleContext, { value: locale }, children);
}

export function useLocale(): Locale {
  return use(LocaleContext);
}

export function useDict() {
  return getDictionary(useLocale());
}

/** 记住用户选的语言一年，下次打开网站（例如直接进 /）就用这个语言 */
export function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
