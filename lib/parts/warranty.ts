import type { LocalizedText, PartCategorySlug } from "./types";

export function inferManufacturerWarranty(
  brand: string,
  categorySlug: PartCategorySlug,
): LocalizedText {
  if (categorySlug === "oil") {
    return { ja: "なし", en: "No" };
  }

  if (brand === "CUSCO" && categorySlug === "suspension") {
    return { ja: "あり（1年/1万km）", en: "Yes (1 yr / 10k km)" };
  }

  if (
    ["TEIN", "BILSTEIN", "LARGUS"].includes(brand) &&
    categorySlug === "suspension"
  ) {
    return { ja: "あり", en: "Yes" };
  }

  if (brand === "HKS" && categorySlug === "suspension") {
    return { ja: "あり", en: "Yes" };
  }

  if (brand === "マツダ純正") {
    return { ja: "あり（純正保証）", en: "Yes (genuine warranty)" };
  }

  if (
    ["HKS", "FUJITSUBO", "WORK", "RAYS", "ENKEI", "BRIDE", "BILSTEIN"].includes(
      brand,
    )
  ) {
    return { ja: "あり", en: "Yes" };
  }

  if (
    ["Spoon", "J's Racing", "JOYFAST", "Garage DEFEND", "AutoExe", "GReddy", "BLITZ", "TANABE", "MOTUL"].includes(
      brand,
    )
  ) {
    return { ja: "要確認", en: "Verify with seller" };
  }

  return { ja: "要確認", en: "Verify with seller" };
}
