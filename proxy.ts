import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, hasLocale, LOCALE_COOKIE } from "@/lib/i18n/config";

// 网址没有语言时（例如 / 或 /products），自动加上语言再跳转：
// 先用用户上次选的语言（cookie），没有的话用中文。
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return;

  // 网站以前有马来文版（/ms/...），旧连结改跳到英文版
  if (pathname === "/ms" || pathname.startsWith("/ms/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname.slice(3)}`;
    return NextResponse.redirect(url, 308);
  }

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = hasLocale(saved) ? saved : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // 跳过 Next.js 内部文件、API 和 public/ 里的文件（图片、favicon 等有 "." 的路径）
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
