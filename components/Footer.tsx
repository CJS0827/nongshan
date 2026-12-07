import Link from "next/link";
import { getDictionary, localePath } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { SITE, whatsappLink } from "@/lib/site";

export default async function Footer() {
  const locale = await getLocale();
  const t = getDictionary(locale);

  return (
    <footer className="bg-forest-900 text-forest-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-lg font-bold text-white">{t.site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-forest-100/80">{t.site.description}</p>
        </div>

        <div>
          <p className="font-semibold text-gold-400">{t.footer.shop}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={localePath(locale, "/products")} className="hover:text-white">{t.nav.products}</Link></li>
            <li><Link href={localePath(locale, "/cart")} className="hover:text-white">{t.nav.cart}</Link></li>
            {/* 阶段 3：加上 关于我们、运送政策、退款政策、隐私政策、条款 */}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-gold-400">{t.footer.contact}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={whatsappLink(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp: +{SITE.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            </li>
            <li>{t.site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-forest-100/60">
        © {t.site.name}. {t.footer.rights}
        <span className="mx-2">·</span>
        <Link href={localePath(locale, "/admin")} className="hover:text-white">
          {t.admin.footerLink}
        </Link>
      </div>
    </footer>
  );
}
