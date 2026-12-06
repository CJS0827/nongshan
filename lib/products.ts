// 示例产品资料（SAMPLE）。名称、价格、规格、用法都要换成你的真实资料。
// 每段文字都要写中文（zh）、英文（en）、马来文（ms）三种。
// 阶段 2 会把这些搬进 Supabase 数据库。

import type { Locale } from "@/lib/i18n/config";

export type Category = "organic" | "compound" | "foliar" | "trace";

export type GrowthStage = "young" | "pre-flower" | "fruiting" | "post-harvest";

/** 一段文字的三种语言版本 */
type Text = Record<Locale, string>;

export type Product = {
  id: string; // 网址用的 id，例如 /zh/products/organic-durian-25kg
  name: Text;
  category: Category;
  npk?: string; // 例如 "15-15-15"
  weight: Text; // 包装规格
  price: number; // 单位：仙（RM85.00 = 8500）
  image: string; // 放在 public/ 里的图片路径
  shortDesc: Text;
  description: Text;
  usage: Record<Locale, string[]>;
  stages: GrowthStage[];
  stock: number;
  featured?: boolean;
};

/** 某个语言下的产品（文字已经换成该语言） */
export type LocalizedProduct = Omit<Product, "name" | "weight" | "shortDesc" | "description" | "usage"> & {
  name: string;
  /** 副标题：英文名；英文页面则显示中文名 */
  altName: string;
  weight: string;
  shortDesc: string;
  description: string;
  usage: string[];
};

export const CATEGORIES: Category[] = ["organic", "compound", "foliar", "trace"];

export const STAGES: GrowthStage[] = ["young", "pre-flower", "fruiting", "post-harvest"];

export const PRODUCTS: Product[] = [
  {
    id: "organic-durian-25kg",
    name: {
      zh: "榴莲专用有机肥",
      en: "Durian Organic Fertilizer",
      ms: "Baja Organik Khas Durian",
    },
    category: "organic",
    weight: { zh: "25kg / 包", en: "25kg / bag", ms: "25kg / beg" },
    price: 8500,
    image: "/products/organic-durian.png",
    shortDesc: {
      zh: "改良土壤、增加有机质，适合全年使用。",
      en: "Improves soil and adds organic matter. Suitable for year-round use.",
      ms: "Memperbaiki tanah dan menambah bahan organik. Sesuai digunakan sepanjang tahun.",
    },
    description: {
      zh: "以发酵有机质为主要原料，帮助疏松土壤、提升保水保肥能力，让根系更健康。适合作为榴莲园的基础用肥。",
      en: "Made mainly from fermented organic matter, it loosens the soil and helps it hold water and nutrients, keeping roots healthy. Ideal as the base fertilizer for any durian orchard.",
      ms: "Diperbuat terutamanya daripada bahan organik yang ditapai, membantu menggemburkan tanah serta meningkatkan keupayaan tanah menyimpan air dan nutrien supaya akar lebih sihat. Sesuai sebagai baja asas untuk kebun durian.",
    },
    usage: {
      zh: ["幼树：每棵 2–3kg，每 2–3 个月一次", "成年树：每棵 5–10kg，每季一次", "沿树冠滴水线开浅沟施用后覆土"],
      en: [
        "Young trees: 2–3kg per tree, every 2–3 months",
        "Mature trees: 5–10kg per tree, once per season",
        "Apply in a shallow trench along the drip line, then cover with soil",
      ],
      ms: [
        "Pokok muda: 2–3kg sepokok, setiap 2–3 bulan",
        "Pokok matang: 5–10kg sepokok, sekali semusim",
        "Tabur dalam alur cetek di sepanjang garisan titisan kanopi, kemudian timbus dengan tanah",
      ],
    },
    stages: ["young", "post-harvest"],
    stock: 120,
    featured: true,
  },
  {
    id: "npk-15-15-15-50kg",
    name: {
      zh: "NPK 15-15-15 均衡复合肥",
      en: "NPK 15-15-15 Balanced Compound",
      ms: "Baja Sebatian Seimbang NPK 15-15-15",
    },
    category: "compound",
    npk: "15-15-15",
    weight: { zh: "50kg / 包", en: "50kg / bag", ms: "50kg / beg" },
    price: 16000,
    image: "/products/npk-15.png",
    shortDesc: {
      zh: "氮磷钾均衡，适合幼树生长与采收后恢复。",
      en: "Balanced N-P-K for young tree growth and post-harvest recovery.",
      ms: "N-P-K seimbang untuk pertumbuhan pokok muda dan pemulihan selepas tuai.",
    },
    description: {
      zh: "氮、磷、钾比例均衡，帮助幼树长枝长叶，也适合采收后快速恢复树势。颗粒均匀，易于撒施。",
      en: "An even balance of nitrogen, phosphorus and potassium helps young trees grow branches and leaves, and helps trees recover quickly after harvest. Uniform granules are easy to spread.",
      ms: "Nisbah nitrogen, fosforus dan kalium yang seimbang membantu pokok muda menumbuhkan dahan dan daun, serta memulihkan pokok dengan cepat selepas tuai. Butirannya seragam dan mudah ditabur.",
    },
    usage: {
      zh: ["幼树：每棵 0.3–0.5kg，每月一次", "采收后：每棵 1–2kg", "施后适量淋水"],
      en: ["Young trees: 0.3–0.5kg per tree, once a month", "After harvest: 1–2kg per tree", "Water lightly after applying"],
      ms: ["Pokok muda: 0.3–0.5kg sepokok, sebulan sekali", "Selepas tuai: 1–2kg sepokok", "Siram sedikit air selepas membaja"],
    },
    stages: ["young", "post-harvest"],
    stock: 80,
    featured: true,
  },
  {
    id: "npk-12-12-17-25kg",
    name: {
      zh: "开花促果高钾肥",
      en: "NPK 12-12-17+2MgO Bloom & Fruit",
      ms: "Baja Kalium Tinggi Bunga & Buah",
    },
    category: "compound",
    npk: "12-12-17+2MgO",
    weight: { zh: "25kg / 包", en: "25kg / bag", ms: "25kg / beg" },
    price: 12000,
    image: "/products/npk-bloom.png",
    shortDesc: {
      zh: "高钾配方加镁，促进开花与果实发育。",
      en: "High-potassium formula with magnesium to boost flowering and fruit development.",
      ms: "Formula kalium tinggi dengan magnesium untuk menggalakkan pembungaan dan perkembangan buah.",
    },
    description: {
      zh: "较高的钾含量配合镁元素，帮助花芽分化、提高坐果率，并促进果肉饱满、颜色均匀。",
      en: "Higher potassium plus magnesium supports flower bud formation and better fruit set, and helps produce full, evenly coloured flesh.",
      ms: "Kandungan kalium yang lebih tinggi bersama magnesium membantu pembentukan putik bunga dan meningkatkan kadar menjadi buah, di samping menghasilkan isi yang padat dan sekata warnanya.",
    },
    usage: {
      zh: ["开花前 1–2 个月开始施用", "成年树：每棵 1–2kg，每月一次", "结果期可分 2–3 次少量多施"],
      en: [
        "Start 1–2 months before flowering",
        "Mature trees: 1–2kg per tree, once a month",
        "During fruiting, split into 2–3 smaller applications",
      ],
      ms: [
        "Mula guna 1–2 bulan sebelum berbunga",
        "Pokok matang: 1–2kg sepokok, sebulan sekali",
        "Semasa berbuah, bahagikan kepada 2–3 kali dalam kuantiti kecil",
      ],
    },
    stages: ["pre-flower", "fruiting"],
    stock: 60,
    featured: true,
  },
  {
    id: "foliar-growth-1l",
    name: {
      zh: "榴莲叶面营养液",
      en: "Durian Foliar Booster",
      ms: "Baja Daun Durian",
    },
    category: "foliar",
    weight: { zh: "1L / 瓶", en: "1L / bottle", ms: "1L / botol" },
    price: 4500,
    image: "/products/foliar.png",
    shortDesc: {
      zh: "叶面喷施，快速补充营养。",
      en: "Sprayed on the leaves for a fast nutrient boost.",
      ms: "Disembur pada daun untuk tambahan nutrien yang pantas.",
    },
    description: {
      zh: "通过叶片快速吸收的液体营养，适合在新叶期或树势较弱时补充。稀释后喷施，吸收快、见效快。",
      en: "Liquid nutrients absorbed quickly through the leaves, ideal during new leaf flushes or when trees are weak. Dilute and spray for fast uptake and quick results.",
      ms: "Nutrien cecair yang cepat diserap melalui daun, sesuai digunakan semasa pucuk baharu atau ketika pokok lemah. Cairkan dan sembur; cepat diserap dan cepat menampakkan hasil.",
    },
    usage: {
      zh: ["稀释 500–800 倍后喷施", "每 10–14 天一次", "避开正午高温与雨前喷施"],
      en: ["Dilute 1:500–800 before spraying", "Every 10–14 days", "Avoid spraying in the midday heat or before rain"],
      ms: [
        "Cairkan 1:500–800 sebelum disembur",
        "Setiap 10–14 hari",
        "Elakkan menyembur pada waktu tengah hari yang panas atau sebelum hujan",
      ],
    },
    stages: ["young", "fruiting"],
    stock: 200,
  },
  {
    id: "chicken-manure-25kg",
    name: {
      zh: "鸡粪有机颗粒肥",
      en: "Chicken Manure Pellets",
      ms: "Baja Pelet Tahi Ayam",
    },
    category: "organic",
    weight: { zh: "25kg / 包", en: "25kg / bag", ms: "25kg / beg" },
    price: 3500,
    image: "/products/chicken-manure.png",
    shortDesc: {
      zh: "经济实惠的有机颗粒，补充土壤养分。",
      en: "Affordable organic pellets that replenish soil nutrients.",
      ms: "Pelet organik yang berpatutan untuk menambah nutrien tanah.",
    },
    description: {
      zh: "经高温处理的鸡粪颗粒，气味低、施用方便，可提升土壤有机质与微生物活性。",
      en: "Heat-treated chicken manure pellets with low odour that are easy to apply. Increases soil organic matter and microbial activity.",
      ms: "Pelet tahi ayam yang dirawat pada suhu tinggi, kurang berbau dan mudah digunakan. Meningkatkan bahan organik dan aktiviti mikrob dalam tanah.",
    },
    usage: {
      zh: ["每棵 3–5kg，每季一次", "可与复合肥搭配使用", "施后覆土"],
      en: ["3–5kg per tree, once per season", "Can be used together with compound fertilizer", "Cover with soil after applying"],
      ms: ["3–5kg sepokok, sekali semusim", "Boleh digunakan bersama baja sebatian", "Timbus dengan tanah selepas membaja"],
    },
    stages: ["young", "post-harvest"],
    stock: 150,
  },
  {
    id: "trace-boron-zinc-1kg",
    name: {
      zh: "硼锌微量元素",
      en: "Boron & Zinc Trace Elements",
      ms: "Unsur Surih Boron & Zink",
    },
    category: "trace",
    weight: { zh: "1kg / 包", en: "1kg / pack", ms: "1kg / paket" },
    price: 3000,
    image: "/products/trace.png",
    shortDesc: {
      zh: "补充硼和锌，减少落花落果。",
      en: "Supplies boron and zinc to reduce flower and fruit drop.",
      ms: "Membekalkan boron dan zink untuk mengurangkan keguguran bunga dan buah.",
    },
    description: {
      zh: "硼与锌对开花授粉和果实发育很重要。缺乏时容易出现落花、畸形果。建议在开花前后补充。",
      en: "Boron and zinc are essential for flowering, pollination and fruit development. A shortage often leads to flower drop and misshapen fruit. Apply before and after flowering.",
      ms: "Boron dan zink penting untuk pembungaan, pendebungaan dan perkembangan buah. Kekurangannya sering menyebabkan bunga gugur dan buah cacat. Disyorkan digunakan sebelum dan selepas berbunga.",
    },
    usage: {
      zh: ["溶于水后叶面喷施或淋根", "开花前与谢花后各施一次", "请勿超量使用"],
      en: [
        "Dissolve in water, then spray on the leaves or pour around the roots",
        "Apply once before flowering and once after the flowers drop",
        "Do not exceed the recommended amount",
      ],
      ms: [
        "Larutkan dalam air, kemudian sembur pada daun atau siram di sekeliling akar",
        "Guna sekali sebelum berbunga dan sekali selepas bunga gugur",
        "Jangan guna melebihi kadar yang disyorkan",
      ],
    },
    stages: ["pre-flower", "fruiting"],
    stock: 90,
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function localizeProduct(product: Product, locale: Locale): LocalizedProduct {
  return {
    ...product,
    name: product.name[locale],
    altName: locale === "en" ? product.name.zh : product.name.en,
    weight: product.weight[locale],
    shortDesc: product.shortDesc[locale],
    description: product.description[locale],
    usage: product.usage[locale],
  };
}
