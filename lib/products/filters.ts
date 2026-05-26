import { categories, carModels, manufacturers } from "@/lib/data";
import type { Locale } from "@/lib/i18n/types";
import { getPartBrandBySlug, partBrands } from "@/lib/parts/brands";
import { getProductCategoryLabel } from "@/lib/products/labels";

/** 商品検索で使うパーツブランド（スクレイプ元） */
export const productBrandSlugs = ["autoexe", "mazda-genuine", "hks"] as const;

export function getProductBrandOptions() {
  return productBrandSlugs
    .map((slug) => getPartBrandBySlug(slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));
}

export function getProductCategoryOptions(locale: Locale = "ja") {
  return [
    ...categories.map((c) => ({
      slug: c.slug,
      name: getProductCategoryLabel(c.slug, locale) || c.name,
    })),
    { slug: "other", name: getProductCategoryLabel("other", locale) },
  ];
}

export function getCarSlugsForManufacturer(manufacturerSlug: string): string[] {
  const m = manufacturers.find((x) => x.slug === manufacturerSlug);
  if (!m) return [];
  return carModels.filter((c) => c.manufacturer === m.name).map((c) => c.slug);
}

export { carModels, categories, manufacturers, partBrands };
