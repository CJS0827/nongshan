// 服务器组件用：从网址读取当前语言（/zh、/en、/ms），不用一层层传 props。
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getDictionary, hasLocale, type Locale } from "./index";

export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
}

export async function getDict() {
  return getDictionary(await getLocale());
}
