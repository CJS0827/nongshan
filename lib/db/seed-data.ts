// 示例产品（SAMPLE），`npm run db:seed` 会把它们放进数据库。
// 放进数据库之后，请在网站的管理后台修改产品，不用再改这个文件。
import type { Product } from "@/lib/products";

type SeedProduct = Omit<Product, "npk" | "featured" | "published" | "sortOrder"> & {
  npk?: string;
  featured?: boolean;
};

export const SAMPLE_PRODUCTS: SeedProduct[] = [
  {
    id: "organic-durian-25kg",
    name: {
      zh: "榴莲专用有机肥",
      en: "Durian Organic Fertilizer",
    },
    category: "organic",
    weight: { zh: "25kg / 包", en: "25kg / bag" },
    price: 8500,
    image: "/products/organic-durian.png",
    shortDesc: {
      zh: "改良土壤、增加有机质，适合全年使用。",
      en: "Improves soil and adds organic matter. Suitable for year-round use.",
    },
    description: {
      zh: "以发酵有机质为主要原料，帮助疏松土壤、提升保水保肥能力，让根系更健康。适合作为榴莲园的基础用肥。",
      en: "Made mainly from fermented organic matter, it loosens the soil and helps it hold water and nutrients, keeping roots healthy. Ideal as the base fertilizer for any durian orchard.",
    },
    usage: {
      zh: ["幼树：每棵 2–3kg，每 2–3 个月一次", "成年树：每棵 5–10kg，每季一次", "沿树冠滴水线开浅沟施用后覆土"],
      en: [
        "Young trees: 2–3kg per tree, every 2–3 months",
        "Mature trees: 5–10kg per tree, once per season",
        "Apply in a shallow trench along the drip line, then cover with soil",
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
    },
    category: "compound",
    npk: "15-15-15",
    weight: { zh: "50kg / 包", en: "50kg / bag" },
    price: 16000,
    image: "/products/npk-15.png",
    shortDesc: {
      zh: "氮磷钾均衡，适合幼树生长与采收后恢复。",
      en: "Balanced N-P-K for young tree growth and post-harvest recovery.",
    },
    description: {
      zh: "氮、磷、钾比例均衡，帮助幼树长枝长叶，也适合采收后快速恢复树势。颗粒均匀，易于撒施。",
      en: "An even balance of nitrogen, phosphorus and potassium helps young trees grow branches and leaves, and helps trees recover quickly after harvest. Uniform granules are easy to spread.",
    },
    usage: {
      zh: ["幼树：每棵 0.3–0.5kg，每月一次", "采收后：每棵 1–2kg", "施后适量淋水"],
      en: ["Young trees: 0.3–0.5kg per tree, once a month", "After harvest: 1–2kg per tree", "Water lightly after applying"],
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
    },
    category: "compound",
    npk: "12-12-17+2MgO",
    weight: { zh: "25kg / 包", en: "25kg / bag" },
    price: 12000,
    image: "/products/npk-bloom.png",
    shortDesc: {
      zh: "高钾配方加镁，促进开花与果实发育。",
      en: "High-potassium formula with magnesium to boost flowering and fruit development.",
    },
    description: {
      zh: "较高的钾含量配合镁元素，帮助花芽分化、提高坐果率，并促进果肉饱满、颜色均匀。",
      en: "Higher potassium plus magnesium supports flower bud formation and better fruit set, and helps produce full, evenly coloured flesh.",
    },
    usage: {
      zh: ["开花前 1–2 个月开始施用", "成年树：每棵 1–2kg，每月一次", "结果期可分 2–3 次少量多施"],
      en: [
        "Start 1–2 months before flowering",
        "Mature trees: 1–2kg per tree, once a month",
        "During fruiting, split into 2–3 smaller applications",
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
    },
    category: "trace",
    weight: { zh: "1L / 瓶", en: "1L / bottle" },
    price: 4500,
    image: "/products/foliar.png",
    shortDesc: {
      zh: "叶面喷施，快速补充营养。",
      en: "Sprayed on the leaves for a fast nutrient boost.",
    },
    description: {
      zh: "通过叶片快速吸收的液体营养，适合在新叶期或树势较弱时补充。稀释后喷施，吸收快、见效快。",
      en: "Liquid nutrients absorbed quickly through the leaves, ideal during new leaf flushes or when trees are weak. Dilute and spray for fast uptake and quick results.",
    },
    usage: {
      zh: ["稀释 500–800 倍后喷施", "每 10–14 天一次", "避开正午高温与雨前喷施"],
      en: ["Dilute 1:500–800 before spraying", "Every 10–14 days", "Avoid spraying in the midday heat or before rain"],
    },
    stages: ["young", "fruiting"],
    stock: 200,
  },
  {
    id: "chicken-manure-25kg",
    name: {
      zh: "鸡粪有机颗粒肥",
      en: "Chicken Manure Pellets",
    },
    category: "organic",
    weight: { zh: "25kg / 包", en: "25kg / bag" },
    price: 3500,
    image: "/products/chicken-manure.png",
    shortDesc: {
      zh: "经济实惠的有机颗粒，补充土壤养分。",
      en: "Affordable organic pellets that replenish soil nutrients.",
    },
    description: {
      zh: "经高温处理的鸡粪颗粒，气味低、施用方便，可提升土壤有机质与微生物活性。",
      en: "Heat-treated chicken manure pellets with low odour that are easy to apply. Increases soil organic matter and microbial activity.",
    },
    usage: {
      zh: ["每棵 3–5kg，每季一次", "可与复合肥搭配使用", "施后覆土"],
      en: ["3–5kg per tree, once per season", "Can be used together with compound fertilizer", "Cover with soil after applying"],
    },
    stages: ["young", "post-harvest"],
    stock: 150,
  },
  {
    id: "trace-boron-zinc-1kg",
    name: {
      zh: "硼锌微量元素",
      en: "Boron & Zinc Trace Elements",
    },
    category: "trace",
    weight: { zh: "1kg / 包", en: "1kg / pack" },
    price: 3000,
    image: "/products/trace.png",
    shortDesc: {
      zh: "补充硼和锌，减少落花落果。",
      en: "Supplies boron and zinc to reduce flower and fruit drop.",
    },
    description: {
      zh: "硼与锌对开花授粉和果实发育很重要。缺乏时容易出现落花、畸形果。建议在开花前后补充。",
      en: "Boron and zinc are essential for flowering, pollination and fruit development. A shortage often leads to flower drop and misshapen fruit. Apply before and after flowering.",
    },
    usage: {
      zh: ["溶于水后叶面喷施或淋根", "开花前与谢花后各施一次", "请勿超量使用"],
      en: [
        "Dissolve in water, then spray on the leaves or pour around the roots",
        "Apply once before flowering and once after the flowers drop",
        "Do not exceed the recommended amount",
      ],
    },
    stages: ["pre-flower", "fruiting"],
    stock: 90,
  },
];
