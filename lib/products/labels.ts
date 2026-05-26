import { categories } from "@/lib/data";
import type { Locale } from "@/lib/i18n/types";
import { getPartBrandBySlug } from "@/lib/parts/brands";

export function getProductCategoryLabel(slug: string | null | undefined, locale: Locale): string {
  if (!slug) return "";
  if (slug === "other") return locale === "en" ? "Other" : "その他";
  const cat = categories.find((c) => c.slug === slug);
  if (cat) return cat.name;
  return slug;
}

export function getProductBrandLabel(slug: string | null | undefined): string {
  if (!slug) return "";
  return getPartBrandBySlug(slug)?.name ?? slug;
}
