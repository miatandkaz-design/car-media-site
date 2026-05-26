import catalog from "@/data/nd-oem-products.json";

export type OemProductSource = "autoexe" | "mazda";

export type OemCatalogProduct = {
  id: string;
  source: OemProductSource;
  name: string;
  productUrl: string;
  imageUrl?: string;
  /** 適合型式（スクレイプ時の生データ） */
  fitment?: string;
};

export type OemCatalogData = {
  scrapedAt: string;
  carSlug: string;
  products: OemCatalogProduct[];
};

const data = catalog as OemCatalogData;

export function getOemCatalog(carSlug: string): OemCatalogData | undefined {
  if (data.carSlug !== carSlug) return undefined;
  return data;
}

export function getOemProducts(
  carSlug: string,
  source?: OemProductSource,
): OemCatalogProduct[] {
  const catalogData = getOemCatalog(carSlug);
  if (!catalogData) return [];
  if (!source) return catalogData.products;
  return catalogData.products.filter((p) => p.source === source);
}

export function getOemProductById(
  carSlug: string,
  id: string,
): OemCatalogProduct | undefined {
  return getOemProducts(carSlug).find((p) => p.id === id);
}

export const OEM_SOURCE_LABELS: Record<
  OemProductSource,
  { ja: string; en: string; siteUrl: string }
> = {
  autoexe: {
    ja: "AutoExe",
    en: "AutoExe",
    siteUrl: "https://www.autoexe.co.jp/?page_id=14921",
  },
  mazda: {
    ja: "マツダ公式",
    en: "Mazda Official",
    siteUrl: "https://www.mazda.co.jp/cars/passenger/roadster/accessories/",
  },
};

/** 画像ありを優先してプレビュー用に取得 */
export function getOemPreviewProducts(
  carSlug: string,
  source: OemProductSource,
  limit = 8,
): OemCatalogProduct[] {
  const withImage = getOemProducts(carSlug, source).filter((p) => p.imageUrl);
  const rest = getOemProducts(carSlug, source).filter((p) => !p.imageUrl);
  return [...withImage, ...rest].slice(0, limit);
}
