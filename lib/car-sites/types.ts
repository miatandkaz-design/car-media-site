import type { PartCategorySlug } from "@/lib/parts/types";

/** 車種専用サイトのカテゴリ（パーツ一覧用） */
export type CarSiteCategorySlug =
  | "suspension"
  | "chassis-other"
  | "intake-exhaust"
  | "seats"
  | "ecu"
  | "oil"
  | "reinforcement";

export type CarSiteCategory = {
  slug: CarSiteCategorySlug;
  name: string;
  description: string;
  icon: string;
  /** 内部パーツデータの categorySlug への対応 */
  partCategories: PartCategorySlug[];
};

export type CarSiteConfig = {
  carSlug: string;
  enabled: boolean;
  categories: CarSiteCategory[];
};
