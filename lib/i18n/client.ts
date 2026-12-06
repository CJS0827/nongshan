"use client";

// 客户端组件用：从网址读取当前语言。
import { useParams } from "next/navigation";
import { DEFAULT_LOCALE, getDictionary, hasLocale, LOCALE_COOKIE, type Locale } from "./index";

export function useLocale(): Locale {
  const { lang } = useParams<{ lang?: string }>();
  return hasLocale(lang) ? lang : DEFAULT_LOCALE;
}

export function useDict() {
  return getDictionary(useLocale());
}

/** 记住用户选的语言一年，下次打开网站（例如直接进 /）就用这个语言 */
export function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
