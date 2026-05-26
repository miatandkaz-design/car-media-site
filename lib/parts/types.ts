export type PartCategorySlug =
  | "exhaust"
  | "suspension"
  | "chassis-other"
  | "intake"
  | "electronics"
  | "cooling"
  | "forced-induction"
  | "engine"
  | "oil"
  | "wheels"
  | "seats";

export type LocalizedText = {
  ja: string;
  en: string;
};

export type Part = {
  id: string;
  slug: string;
  brand: string;
  name: LocalizedText;
  categorySlug: PartCategorySlug;
  carModelSlugs: string[];
  manufacturerSlugs: string[];
  specs: Record<string, string>;
  /** メーカー公式の製品ページURL */
  productUrl?: string;
  /** 詳細ページ用製品画像（メーカー公式） */
  imageUrl?: string;
  /** メーカー保証の有無 */
  manufacturerWarranty?: LocalizedText;
  sourceNote?: LocalizedText;
};

export type SpecColumn = {
  key: string;
  label: LocalizedText;
  unit?: LocalizedText;
  /** 前後2値を1列にまとめて表示 */
  pair?: { front: string; rear: string };
};
