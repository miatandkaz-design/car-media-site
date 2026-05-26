import { getCarSite } from "@/lib/car-sites/config";
import type { CarSiteCategory } from "@/lib/car-sites/types";
import { getPartBrandSlug } from "./brands";
import type { Part, PartCategorySlug } from "./types";
import { getPartBySlug, parts } from "./data";

export type PartsSearchFilters = {
  q?: string;
  brand?: string;
  /** 対応車種 slug（必須） */
  car: string;
  category?: string;
};

export const SEARCH_PARAM = "search";

function normalizeQuery(q: string): string {
  return q.trim().toLowerCase();
}

function partSearchText(part: Part): string {
  return [
    part.brand,
    part.name.ja,
    part.name.en,
    part.categorySlug,
    ...part.carModelSlugs,
    ...part.manufacturerSlugs,
    ...Object.values(part.specs),
    part.sourceNote?.ja,
    part.sourceNote?.en,
  ]
    .join(" ")
    .toLowerCase();
}

/** 車種一致を必須とし、非対応パーツを除外 */
export function searchParts(filters: PartsSearchFilters): Part[] {
  const car = filters.car.trim();
  if (!car) return [];

  const q = filters.q ? normalizeQuery(filters.q) : "";
  const brand = filters.brand?.trim();
  const category = filters.category?.trim() as PartCategorySlug | undefined;

  return parts.filter((part) => {
    if (!part.carModelSlugs.includes(car)) {
      return false;
    }
    if (brand && getPartBrandSlug(part.brand) !== brand) {
      return false;
    }
    if (category && part.categorySlug !== category) {
      return false;
    }
    if (q && !partSearchText(part).includes(q)) {
      return false;
    }
    return true;
  });
}

export function isSearchSubmitted(params: {
  search?: string | null;
  car?: string | null;
}): boolean {
  return params.search === "1" && Boolean(params.car?.trim());
}

export function getPartsByIds(ids: string[]): Part[] {
  const set = new Set(ids);
  return parts.filter((p) => set.has(p.id));
}

/** 車種専用サイト：カテゴリマッピングで絞り込み */
export function searchPartsForCarSite(
  carSlug: string,
  siteCategory: CarSiteCategory | null,
  filters?: { q?: string; brand?: string },
): Part[] {
  const car = carSlug.trim();
  if (!car) return [];

  const q = filters?.q ? normalizeQuery(filters.q) : "";
  const brand = filters?.brand?.trim();

  return parts.filter((part) => {
    if (!part.carModelSlugs.includes(car)) return false;

    if (siteCategory) {
      if (siteCategory.partCategories.length === 0) return false;
      if (!siteCategory.partCategories.includes(part.categorySlug)) {
        return false;
      }
    }

    if (brand && getPartBrandSlug(part.brand) !== brand) return false;
    if (q && !partSearchText(part).includes(q)) return false;
    return true;
  });
}

/** 車種サイトで表示可能なパーツ（slug一致かつ車種対応） */
export function getPartForCarSite(
  carSlug: string,
  partSlug: string,
): Part | undefined {
  const part = getPartBySlug(partSlug);
  if (!part?.carModelSlugs.includes(carSlug)) return undefined;
  return part;
}

/** パーツが属する車種サイトのカテゴリ（表示用） */
export function getSiteCategoryForPart(
  carSlug: string,
  part: Part,
): CarSiteCategory | undefined {
  const site = getCarSite(carSlug);
  if (!site) return undefined;
  return site.categories.find((c) =>
    c.partCategories.includes(part.categorySlug),
  );
}

/** 車種サイト（カテゴリ単位）で掲載があるブランド */
export function getBrandsForCarSite(
  carSlug: string,
  siteCategory: CarSiteCategory | null,
): { slug: string; name: string }[] {
  const names = new Set<string>();
  for (const part of searchPartsForCarSite(carSlug, siteCategory)) {
    names.add(part.brand);
  }
  return [...names]
    .sort((a, b) => a.localeCompare(b, "ja"))
    .map((name) => ({ name, slug: getPartBrandSlug(name) }));
}

/** 車種に対応するブランド名（重複なし・五十音相当でソートは呼び出し側） */
export function getBrandsForCar(carSlug: string): string[] {
  const brands = new Set<string>();
  for (const part of parts) {
    if (part.carModelSlugs.includes(carSlug)) {
      brands.add(part.brand);
    }
  }
  return [...brands].sort((a, b) => a.localeCompare(b, "ja"));
}
