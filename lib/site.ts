// 网站基本资料：联系方式都在这里改
// 网站名称、标语、简介、地点等需要翻译的文字在 lib/i18n/dictionaries/ 里改
export const SITE = {
  // TODO: 换成你的 WhatsApp 号码（国家代码开头，不要 + 和空格）
  whatsapp: "601129633621",
  email: "hello@example.com",
};

/** message 用当前语言的文字，例如 dict.whatsapp.defaultMessage */
export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
