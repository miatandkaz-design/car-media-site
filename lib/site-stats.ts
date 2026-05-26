import { carModels, categories } from "@/lib/data";
import { getEnabledCarSlugs } from "@/lib/car-sites/config";
import { partBrands } from "@/lib/parts/brands";
import { parts } from "@/lib/parts/data";
import { searchPartsForCarSite } from "@/lib/parts/search";

export function getSiteStats() {
  const ndParts = searchPartsForCarSite("nd-roadster", null);

  return {
    partsCount: ndParts.length,
    categoriesCount: categories.length,
    carModelsCount: getEnabledCarSlugs().length,
    brandsCount: partBrands.length,
  };
}
