import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HTML_LANG, LOCALES } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/i18n/client";
import { getDict, getLocale } from "@/lib/i18n/server";
import { SITE } from "@/lib/site";
import "../globals.css";

// 在 build 时预先生成三种语言的页面：/zh、/en、/ms
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return {
    title: {
      default: `${SITE.name} | ${t.site.tagline}`,
      template: `%s | ${SITE.name}`,
    },
    description: t.site.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();

  return (
    <html lang={HTML_LANG[locale]} className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <LocaleProvider locale={locale}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
