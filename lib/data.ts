import { carSiteConfigs } from "@/lib/car-sites/config";

export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: string;
};

export type CarModel = {
  slug: string;
  name: string;
  manufacturer: string;
  tagline: string;
  gradient: string;
  /** 車種専用サイトを公開しているか */
  siteEnabled?: boolean;
};

export type Manufacturer = {
  slug: string;
  name: string;
  country: string;
  modelCount: number;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  carModel: string;
  carModelSlug: string;
  manufacturer: string;
  manufacturerSlug: string;
  publishedAt: string;
  readTime: number;
  eyecatchGradient: string;
  featured?: boolean;
};

/** 管理画面・記事用（NDロードスターサイトのカテゴリ） */
export const categories: Category[] = (
  carSiteConfigs["nd-roadster"]?.categories ?? []
).map((c) => ({
  slug: c.slug,
  name: c.name,
  description: c.description,
  icon: c.icon,
}));

export const carModels: CarModel[] = [
  {
    slug: "nd-roadster",
    name: "NDロードスター",
    manufacturer: "マツダ",
    tagline: "軽量スポーツの定番カスタム",
    gradient: "from-red-900/80 via-rose-950 to-zinc-950",
    siteEnabled: true,
  },
  {
    slug: "gr86",
    name: "GR86",
    manufacturer: "トヨタ",
    tagline: "FRスポーツの新基準",
    gradient: "from-orange-900/80 via-red-950 to-zinc-950",
  },
  {
    slug: "brz",
    name: "BRZ",
    manufacturer: "スバル",
    tagline: "低重心FRの魅力を最大化",
    gradient: "from-blue-900/80 via-indigo-950 to-zinc-950",
  },
  {
    slug: "swift-sport",
    name: "スイフトスポーツ",
    manufacturer: "スズキ",
    tagline: "軽量ホットハッチの代表格",
    gradient: "from-emerald-900/80 via-teal-950 to-zinc-950",
  },
  {
    slug: "civic",
    name: "シビック",
    manufacturer: "ホンダ",
    tagline: "FFスポーツのカスタム王道",
    gradient: "from-sky-900/80 via-cyan-950 to-zinc-950",
  },
];

export const manufacturers: Manufacturer[] = [
  { slug: "mazda", name: "マツダ", country: "日本", modelCount: 1 },
  { slug: "toyota", name: "トヨタ", country: "日本", modelCount: 1 },
  { slug: "subaru", name: "スバル", country: "日本", modelCount: 1 },
  { slug: "suzuki", name: "スズキ", country: "日本", modelCount: 1 },
  { slug: "honda", name: "ホンダ", country: "日本", modelCount: 1 },
];

export const articles: Article[] = [
  {
    slug: "nd-roadster-tein-flex-z",
    title: "【NDロードスター】TEIN FLEX Zの適合データを読み解く｜ND5RC MT向け",
    excerpt:
      "マツダ公表諸元とTEIN適合表をもとに、ND5RC MT向けFLEX Zの基準車高・スプリングレート・調整範囲を整理。",
    category: "サスペンション",
    categorySlug: "suspension",
    carModel: "NDロードスター",
    carModelSlug: "nd-roadster",
    manufacturer: "マツダ",
    manufacturerSlug: "mazda",
    publishedAt: "2026-05-22",
    readTime: 7,
    eyecatchGradient: "from-red-900/80 via-rose-950 to-zinc-950",
    featured: true,
  },
  {
    slug: "gr86-hks-hipermax-s",
    title: "【GR86】HKS HIPERMAX Sの車高・減衰データを公式情報で整理",
    excerpt:
      "HKS製品DBに掲載されたGR86（ZN8）向けHIPERMAX Sの減衰段数、出荷時車高、走行可能範囲を解説。",
    category: "サスペンション",
    categorySlug: "suspension",
    carModel: "GR86",
    carModelSlug: "gr86",
    manufacturer: "トヨタ",
    manufacturerSlug: "toyota",
    publishedAt: "2026-05-21",
    readTime: 6,
    eyecatchGradient: "from-orange-900/80 via-red-950 to-zinc-950",
    featured: true,
  },
  {
    slug: "gr86-factory-wheel-spec",
    title: "【GR86】工場装着タイヤ・ホイールの確認方法とインチアップの前提",
    excerpt:
      "トヨタ公表のタイヤサイズ215/45R17を起点に、ホイールカスタム前に確認すべき公式情報を整理。",
    category: "ホイール",
    categorySlug: "wheels",
    carModel: "GR86",
    carModelSlug: "gr86",
    manufacturer: "トヨタ",
    manufacturerSlug: "toyota",
    publishedAt: "2026-05-20",
    readTime: 5,
    eyecatchGradient: "from-orange-900/80 via-amber-950 to-zinc-950",
  },
  {
    slug: "gr86-hks-legamax-premium",
    title: "【GR86】HKS Legamax Premium（32018-AF018）の認証と装着仕様",
    excerpt:
      "マフラー事前認証制度の認証情報、純正中間パイプ使用時の地上高、適合年式の注意点を整理。",
    category: "エキゾースト",
    categorySlug: "exhaust",
    carModel: "GR86",
    carModelSlug: "gr86",
    manufacturer: "トヨタ",
    manufacturerSlug: "toyota",
    publishedAt: "2026-05-19",
    readTime: 6,
    eyecatchGradient: "from-zinc-800 via-zinc-900 to-zinc-950",
  },
  {
    slug: "nd-roadster-custom-base",
    title: "【NDロードスター】マツダ公式諸元から読むカスタムの前提",
    excerpt:
      "NDロードスターの寸法・駆動方式・パワートレインを主要諸元表ベースで整理し、カスタム選定の土台を解説。",
    category: "サスペンション",
    categorySlug: "suspension",
    carModel: "NDロードスター",
    carModelSlug: "nd-roadster",
    manufacturer: "マツダ",
    manufacturerSlug: "mazda",
    publishedAt: "2026-05-18",
    readTime: 5,
    eyecatchGradient: "from-red-950/80 via-zinc-900 to-zinc-950",
  },
];
