import type { PartCategorySlug, SpecColumn } from "./types";

export const specColumnsByCategory: Record<PartCategorySlug, SpecColumn[]> = {
  exhaust: [
    {
      key: "pipeDiameter",
      label: { ja: "パイプ径", en: "Pipe diameter" },
      unit: { ja: "mm", en: "mm" },
    },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "soundLevel", label: { ja: "サウンド特性", en: "Sound character" } },
    {
      key: "weight",
      label: { ja: "重量", en: "Weight" },
      unit: { ja: "kg", en: "kg" },
    },
    { key: "tipStyle", label: { ja: "テール形状", en: "Tip style" } },
    { key: "certified", label: { ja: "認証・適合", en: "Certification" } },
  ],
  suspension: [
    {
      key: "dropRange",
      label: { ja: "車高調整（前／後）", en: "Drop range (F/R)" },
      unit: { ja: "mm", en: "mm" },
      pair: { front: "dropRangeFront", rear: "dropRangeRear" },
    },
    {
      key: "springRate",
      label: { ja: "バネレート（前／後）", en: "Spring rate (F/R)" },
      unit: { ja: "N/mm", en: "N/mm" },
      pair: { front: "springRateFront", rear: "springRateRear" },
    },
    { key: "dampingAdjustment", label: { ja: "減衰調整", en: "Damping adjust" } },
    { key: "rideHeightAdjust", label: { ja: "車高調整方式", en: "Height adjust" } },
    { key: "fitment", label: { ja: "適合型式", en: "Fitment" } },
  ],
  "chassis-other": [
    { key: "partType", label: { ja: "種別", en: "Type" } },
    { key: "compatibility", label: { ja: "適合型式", en: "Fitment" } },
    { key: "productCode", label: { ja: "品番", en: "Part no." } },
    { key: "notes", label: { ja: "備考", en: "Notes" } },
  ],
  intake: [
    { key: "intakeType", label: { ja: "タイプ", en: "Type" } },
    { key: "filterType", label: { ja: "エアクリーナー", en: "Air filter" } },
    {
      key: "pipeDiameter",
      label: { ja: "パイプ径", en: "Pipe diameter" },
      unit: { ja: "mm", en: "mm" },
    },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "streetLegal", label: { ja: "車検想定", en: "Street use" } },
  ],
  electronics: [
    { key: "productType", label: { ja: "製品タイプ", en: "Product type" } },
    { key: "features", label: { ja: "主な機能", en: "Features" } },
    { key: "compatibility", label: { ja: "対応", en: "Compatibility" } },
    { key: "streetLegal", label: { ja: "車検想定", en: "Street use" } },
  ],
  cooling: [
    { key: "productType", label: { ja: "製品タイプ", en: "Product type" } },
    { key: "coreSize", label: { ja: "コアサイズ", en: "Core size" } },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "fitment", label: { ja: "適合", en: "Fitment" } },
    { key: "streetLegal", label: { ja: "車検想定", en: "Street use" } },
  ],
  "forced-induction": [
    { key: "kitType", label: { ja: "過給方式", en: "Forced induction" } },
    { key: "turboType", label: { ja: "タービン/SC", en: "Turbine / SC" } },
    { key: "boostUp", label: { ja: "目安アップ", en: "Boost gain" } },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "fitment", label: { ja: "適合", en: "Fitment" } },
    { key: "streetLegal", label: { ja: "車検想定", en: "Street use" } },
  ],
  engine: [
    { key: "partType", label: { ja: "部品種別", en: "Part type" } },
    { key: "spec", label: { ja: "スペック", en: "Spec" } },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "compatibility", label: { ja: "対応エンジン", en: "Engine fit" } },
  ],
  oil: [
    { key: "viscosity", label: { ja: "粘度", en: "Viscosity" } },
    { key: "apiStandard", label: { ja: "API規格", en: "API grade" } },
    { key: "ilsac", label: { ja: "ILSAC", en: "ILSAC" } },
    { key: "baseOil", label: { ja: "ベースオイル", en: "Base oil" } },
    {
      key: "volumeL",
      label: { ja: "容量", en: "Volume" },
      unit: { ja: "L", en: "L" },
    },
    { key: "drainInterval", label: { ja: "交換目安", en: "Change interval" } },
  ],
  seats: [
    { key: "seatType", label: { ja: "シートタイプ", en: "Seat type" } },
    { key: "railFitment", label: { ja: "レール適合", en: "Rail fitment" } },
    {
      key: "weight",
      label: { ja: "重量（1脚）", en: "Weight (each)" },
      unit: { ja: "kg", en: "kg" },
    },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "streetLegal", label: { ja: "車検想定", en: "Street use" } },
  ],
  wheels: [
    {
      key: "size",
      label: { ja: "サイズ", en: "Size" },
      unit: { ja: "inch", en: "in" },
    },
    {
      key: "width",
      label: { ja: "リム幅", en: "Width" },
      unit: { ja: "inch", en: "in" },
    },
    {
      key: "inset",
      label: { ja: "インセット", en: "Inset" },
      unit: { ja: "mm", en: "mm" },
    },
    { key: "pcd", label: { ja: "PCD", en: "PCD" } },
    {
      key: "weight",
      label: { ja: "重量（1本）", en: "Weight (each)" },
      unit: { ja: "kg", en: "kg" },
    },
    { key: "material", label: { ja: "素材", en: "Material" } },
    { key: "loadIndex", label: { ja: "耐荷重指数", en: "Load index" } },
  ],
};

export function getSpecColumns(category: PartCategorySlug) {
  return specColumnsByCategory[category];
}

export function getAllSpecKeysForParts(
  categories: PartCategorySlug[],
): SpecColumn[] {
  const seen = new Set<string>();
  const columns: SpecColumn[] = [];

  for (const cat of categories) {
    for (const col of specColumnsByCategory[cat]) {
      if (!seen.has(col.key)) {
        seen.add(col.key);
        columns.push(col);
      }
    }
  }

  return columns;
}
