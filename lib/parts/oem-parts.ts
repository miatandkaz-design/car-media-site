import catalog from "@/data/nd-oem-products.json";
import type { OemCatalogData, OemCatalogProduct } from "./oem-catalog";
import {
  isChassisOtherProduct,
  isCoiloverProduct,
  ND_VARIANT_FITMENT_LABEL,
  passesNdVariantFilter,
} from "./nd-fitment";
import type { LocalizedText, Part, PartCategorySlug } from "./types";
import { inferManufacturerWarranty } from "./warranty";

const data = catalog as OemCatalogData;

const BRAND_BY_SOURCE = {
  autoexe: "AutoExe",
  mazda: "マツダ純正",
} as const;

function extractProductCode(name: string): string | undefined {
  const paren = name.match(/[（(]([^）)]+)[）)]\s*$/);
  if (paren?.[1] && paren[1].length <= 40) return paren[1].trim();
  const code = name.match(/\b(MND|NDA)[A-Z0-9\s-]{3,}/i);
  return code?.[0]?.replace(/\s+/g, " ").trim();
}

function cleanDisplayName(name: string): string {
  return name
    .replace(/[（(][^）)]+[）)]\s*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** 商品名・URLから比較表カテゴリへ振り分け */
export function categorizeOemProduct(
  name: string,
  productUrl: string,
): PartCategorySlug {
  const t = `${name} ${productUrl}`;

  if (isCoiloverProduct(name)) {
    return "suspension";
  }
  if (isChassisOtherProduct(name)) {
    return "chassis-other";
  }

  if (/シート|レカロ|ハーネス|シートレール/i.test(t)) return "seats";
  if (
    /エンジンオイル|スポーツオイル|ゼロレーシング|オイルフィルタ|ギアオイル|オイルクーラ/i.test(
      t,
    ) &&
    !/キャップ|レベルゲージ|フィラーキャップ/i.test(t)
  ) {
    return "oil";
  }
  if (/ECU|フラッシュ|燃調|ブーストコントロール|サブコン|チューニングモジュール/i.test(t)) {
    return "electronics";
  }
  if (/ターボ|スーパーチャージ|過給|ギガチャージ|GT2|インタークーラ|ブローオフ/i.test(t)) {
    return "forced-induction";
  }
  if (/マフラー|エキゾースト|排気|レゾネータ|テールパイプ|触媒|エキマニ|サウンドエンハンサー/i.test(t)) {
    return "exhaust";
  }
  if (/インテーク|インダクション|エアクリ|吸気|エアフィル|エアボックス|吸排/i.test(t)) {
    return "intake";
  }
  if (/ラジエ|ラジエータ|冷却|ウォーターパイプ/i.test(t)) return "cooling";
  if (/ブレーキ|パッド|ロータ|キャリパー/i.test(t)) return "engine";

  return "engine";
}

function resolveFitmentLabel(item: OemCatalogProduct): string {
  if (item.fitment?.trim()) {
    return item.fitment.trim();
  }
  return ND_VARIANT_FITMENT_LABEL;
}

function buildSpecs(
  category: PartCategorySlug,
  displayName: string,
  productCode: string | undefined,
  fitmentLabel: string,
): Record<string, string> {
  const code = productCode ?? "—";

  switch (category) {
    case "suspension":
      return {
        dropRangeFront: "—",
        dropRangeRear: "—",
        springRateFront: "—",
        springRateRear: "—",
        dampingAdjustment: "公式掲載参照",
        rideHeightAdjust: "—",
        productCode: code,
        fitment: fitmentLabel,
      };
    case "chassis-other":
      return {
        partType: displayName.slice(0, 24),
        compatibility: fitmentLabel,
        productCode: code,
        notes: "公式掲載参照",
      };
    case "exhaust":
      return {
        pipeDiameter: "—",
        material: "—",
        soundLevel: "—",
        weight: "—",
        tipStyle: "—",
        certified: "要確認",
        productCode: code,
        fitment: fitmentLabel,
      };
    case "intake":
      return {
        intakeType: "—",
        filterType: "—",
        pipeDiameter: "—",
        material: "—",
        streetLegal: "要確認",
        productCode: code,
        fitment: fitmentLabel,
      };
    case "electronics":
      return {
        productType: displayName.slice(0, 24),
        features: "—",
        compatibility: fitmentLabel,
        streetLegal: "要確認",
        productCode: code,
      };
    case "oil":
      return {
        viscosity: "—",
        apiStandard: "—",
        ilsac: "—",
        baseOil: "—",
        volumeL: "—",
        drainInterval: "—",
        productCode: code,
        fitment: fitmentLabel,
      };
    case "seats":
      return {
        seatType: "—",
        railFitment: fitmentLabel,
        weight: "—",
        material: "—",
        streetLegal: "要確認",
        productCode: code,
      };
    case "cooling":
      return {
        productType: displayName.slice(0, 24),
        coreSize: "—",
        material: "—",
        fitment: fitmentLabel,
        streetLegal: "要確認",
        productCode: code,
      };
    case "forced-induction":
      return {
        kitType: "—",
        turboType: "—",
        boostUp: "—",
        material: "—",
        fitment: fitmentLabel,
        streetLegal: "要確認",
        productCode: code,
      };
    default:
      return {
        partType: displayName.slice(0, 20),
        spec: "—",
        material: "—",
        compatibility: fitmentLabel,
        productCode: code,
      };
  }
}

function oemSourceNote(source: OemCatalogProduct["source"]): LocalizedText {
  if (source === "mazda") {
    return {
      ja: "マツダ公式アクセサリーより取得",
      en: "From Mazda official accessories",
    };
  }
  return {
    ja: "AutoExe公式より取得",
    en: "From AutoExe official catalog",
  };
}

function oemToPart(item: OemCatalogProduct): Part | null {
  const fitmentRaw = item.fitment ?? "";
  if (
    !passesNdVariantFilter(
      fitmentRaw,
      item.productUrl,
      item.source,
    )
  ) {
    return null;
  }

  const brand = BRAND_BY_SOURCE[item.source];
  const displayName = cleanDisplayName(item.name) || item.name;
  const categorySlug = categorizeOemProduct(item.name, item.productUrl);
  const productCode = extractProductCode(item.name);
  const fitmentLabel = resolveFitmentLabel(item);

  return {
    id: `oem-${item.source}-${item.id}`,
    slug: `oem-${item.source}-${item.id}`,
    brand,
    name: { ja: displayName, en: displayName },
    categorySlug,
    carModelSlugs: ["nd-roadster"],
    manufacturerSlugs: ["mazda"],
    specs: buildSpecs(categorySlug, displayName, productCode, fitmentLabel),
    productUrl: item.productUrl,
    imageUrl: item.imageUrl,
    manufacturerWarranty: inferManufacturerWarranty(brand, categorySlug),
    sourceNote: oemSourceNote(item.source),
  };
}

/** スクレイプJSONから比較表用 Part 一覧（型式フィルタ済み） */
export function buildOemParts(carSlug = "nd-roadster"): Part[] {
  if (data.carSlug !== carSlug) return [];
  return data.products
    .map(oemToPart)
    .filter((p): p is Part => p !== null);
}

export const ndOemParts = buildOemParts();
