// 语言设定：新增语言时，在这里加上代码，并在 dictionaries/ 里加一个翻译文件。
// 这个文件不含翻译内容，proxy.ts 也会用到它。

export const LOCALES = ["zh", "en", "ms"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh";

/** 记住用户选择的语言（proxy.ts 读取，语言切换按钮写入） */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** 切换菜单里显示的名称 */
export const LOCALE_NAMES: Record<Locale, string> = {
  zh: "中文",
  en: "English",
  ms: "Bahasa Melayu",
};

/** 导航栏按钮上的简称 */
export const LOCALE_SHORT: Record<Locale, string> = {
  zh: "中文",
  en: "EN",
  ms: "BM",
};

/** <html lang> 用的语言标签 */
export const HTML_LANG: Record<Locale, string> = {
  zh: "zh-CN",
  en: "en-MY",
  ms: "ms-MY",
};

export function hasLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** 在路径前加上语言：localePath("en", "/products") → "/en/products" */
export function localePath(locale: Locale, path = "/"): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** 把网址里的语言换掉：/zh/products/abc → /en/products/abc */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/");
  if (hasLocale(segments[1])) segments[1] = locale;
  else segments.splice(1, 0, locale);
  return segments.join("/").replace(/\/$/, "") || `/${locale}`;
}
