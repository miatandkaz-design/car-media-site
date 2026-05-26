import type { CarSiteCategory, CarSiteCategorySlug, CarSiteConfig } from "./types";

const ndRoadsterCategories: CarSiteCategory[] = [
  {
    slug: "suspension",
    name: "車高調",
    description: "車高調キット（コイルオーバー）の比較",
    icon: "↕",
    partCategories: ["suspension"],
  },
  {
    slug: "chassis-other",
    name: "足回りその他",
    description: "スプリング・スタビ・ブッシュなど（車高調以外）",
    icon: "⚙",
    partCategories: ["chassis-other"],
  },
  {
    slug: "intake-exhaust",
    name: "吸排気",
    description: "インテーク・マフラー・過給まわり",
    icon: "♪",
    partCategories: ["exhaust", "intake", "forced-induction"],
  },
  {
    slug: "seats",
    name: "シート",
    description: "シート・ホールド周りのパーツ",
    icon: "💺",
    partCategories: ["seats"],
  },
  {
    slug: "ecu",
    name: "ECU",
    description: "ECU・燃調・ブーストコントロール",
    icon: "⚡",
    partCategories: ["electronics"],
  },
  {
    slug: "oil",
    name: "オイル",
    description: "エンジンオイル・メンテナンス",
    icon: "◉",
    partCategories: ["oil"],
  },
  {
    slug: "reinforcement",
    name: "補強パーツ",
    description: "タワーバー・冷却・ドライブトレイン強化",
    icon: "▣",
    partCategories: ["cooling", "engine"],
  },
];

export const carSiteConfigs: Record<string, CarSiteConfig> = {
  "nd-roadster": {
    carSlug: "nd-roadster",
    enabled: true,
    categories: ndRoadsterCategories,
  },
};

export function getCarSite(carSlug: string): CarSiteConfig | undefined {
  const site = carSiteConfigs[carSlug];
  return site?.enabled ? site : undefined;
}

export function getEnabledCarSlugs(): string[] {
  return Object.values(carSiteConfigs)
    .filter((s) => s.enabled)
    .map((s) => s.carSlug);
}

export function getSiteCategory(
  carSlug: string,
  categorySlug: string,
): CarSiteCategory | undefined {
  const site = getCarSite(carSlug);
  if (!site) return undefined;
  return site.categories.find((c) => c.slug === categorySlug);
}

export function isCarSiteCategorySlug(
  slug: string,
): slug is CarSiteCategorySlug {
  return [
    "suspension",
    "chassis-other",
    "intake-exhaust",
    "seats",
    "ecu",
    "oil",
    "reinforcement",
  ].includes(slug);
}

export const BRANDS_NAV_SLUG = "brands" as const;

export function carSiteBasePath(carSlug: string): string {
  return `/cars/${carSlug}`;
}

export function carSiteCategoryPath(
  carSlug: string,
  categorySlug: CarSiteCategorySlug,
): string {
  return `${carSiteBasePath(carSlug)}/${categorySlug}`;
}

export function carSiteBrandsPath(carSlug: string): string {
  return `${carSiteBasePath(carSlug)}/${BRANDS_NAV_SLUG}`;
}

export function carSiteComparePath(carSlug: string): string {
  return `${carSiteBasePath(carSlug)}/compare`;
}

export function carSitePartPath(carSlug: string, partSlug: string): string {
  return `${carSiteBasePath(carSlug)}/parts/${partSlug}`;
}

export function carSiteOfficialPath(carSlug: string): string {
  return `${carSiteBasePath(carSlug)}/official`;
}
