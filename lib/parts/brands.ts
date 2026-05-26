import type { Locale } from "@/lib/i18n/types";

export type PartBrandKind = "manufacturer" | "shop";

export type PartBrand = {
  slug: string;
  name: string;
  url: string;
  kind: PartBrandKind;
  /** 五十音順ソート用（読み仮名） */
  sortKey: string;
};

export const partBrands: PartBrand[] = [
  { slug: "autoexe", name: "AutoExe", url: "https://www.autoexe.co.jp/", kind: "shop", sortKey: "おーとえぐぜ" },
  {
    slug: "mazda-genuine",
    name: "マツダ純正",
    url: "https://www.mazda.co.jp/cars/passenger/roadster/accessories/",
    kind: "manufacturer",
    sortKey: "まつだじゅんしょう",
  },
  { slug: "apio", name: "APIO", url: "https://www.apio-inc.co.jp/", kind: "manufacturer", sortKey: "あぴお" },
  { slug: "largus", name: "LARGUS", url: "https://www.largus-retail.co.jp/", kind: "shop", sortKey: "らーぐす" },
  { slug: "ings", name: "INGS", url: "https://www.ings-net.co.jp/", kind: "manufacturer", sortKey: "いんぐす" },
  { slug: "weds", name: "WedsSport", url: "https://www.weds.co.jp/", kind: "manufacturer", sortKey: "うぇっずすぽーつ" },
  { slug: "hks", name: "HKS", url: "https://www.hks-power.co.jp/", kind: "manufacturer", sortKey: "えいちけーえす" },
  { slug: "enkei", name: "ENKEI", url: "https://www.enkei.co.jp/", kind: "manufacturer", sortKey: "えんけい" },
  { slug: "ssr", name: "SSR", url: "https://www.ssr-wheels.com/", kind: "manufacturer", sortKey: "えすえすあーる" },
  { slug: "castrol", name: "Castrol", url: "https://www.castrol.com/jp/ja_jp/home.html", kind: "manufacturer", sortKey: "きゃすとろーる" },
  { slug: "cusco", name: "CUSCO", url: "https://www.cusco.co.jp/", kind: "manufacturer", sortKey: "くすこ" },
  { slug: "garage-defend", name: "Garage DEFEND", url: "https://www.garagedefend.co.jp/", kind: "shop", sortKey: "がれーじでふぇんど" },
  { slug: "greddy", name: "GReddy", url: "https://www.trust.co.jp/", kind: "manufacturer", sortKey: "ぐれっでぃー" },
  { slug: "spoon", name: "Spoon", url: "https://www.spoonsports.com/", kind: "shop", sortKey: "すぷーん" },
  { slug: "bilstein", name: "BILSTEIN", url: "https://www.bilstein.com/", kind: "manufacturer", sortKey: "びるしゅたいん" },
  { slug: "bride", name: "BRIDE", url: "https://www.bride.co.jp/", kind: "manufacturer", sortKey: "ぶらいど" },
  { slug: "fujitsubo", name: "FUJITSUBO", url: "https://www.fujitsubo.co.jp/", kind: "manufacturer", sortKey: "ふじつぼ" },
  { slug: "blitz", name: "BLITZ", url: "https://www.blitz.co.jp/", kind: "manufacturer", sortKey: "ぶりっつ" },
  { slug: "pennzoil", name: "Pennzoil", url: "https://www.pennzoil.com/", kind: "manufacturer", sortKey: "ぺんゾイル" },
  { slug: "voltex", name: "VOLTEX", url: "https://www.voltex.co.jp/", kind: "manufacturer", sortKey: "ぼるてっくす" },
  { slug: "motul", name: "MOTUL", url: "https://www.motul.com/jp/ja/", kind: "manufacturer", sortKey: "もちゅーる" },
  { slug: "joyfast", name: "JOYFAST", url: "https://www.joyfast.co.jp/", kind: "shop", sortKey: "じょいふぁすと" },
  { slug: "js-racing", name: "J's Racing", url: "https://www.jsracing.co.jp/", kind: "shop", sortKey: "じぇいずれーしんぐ" },
  { slug: "tanabe", name: "TANABE", url: "https://www.tanabe-s.co.jp/", kind: "manufacturer", sortKey: "たなべ" },
  { slug: "tein", name: "TEIN", url: "https://www.tein.co.jp/", kind: "manufacturer", sortKey: "ていん" },
  { slug: "rays", name: "RAYS", url: "https://www.rayswheels.co.jp/", kind: "manufacturer", sortKey: "れいず" },
  { slug: "work", name: "WORK", url: "https://www.work-wheels.co.jp/", kind: "manufacturer", sortKey: "わーく" },
];

export const partManufacturers = partBrands.filter((b) => b.kind === "manufacturer");
export const partShops = partBrands.filter((b) => b.kind === "shop");

const brandByName = new Map(partBrands.map((b) => [b.name, b]));

export function getSortedPartBrands(locale: Locale = "ja"): PartBrand[] {
  return [...partBrands].sort((a, b) => {
    if (locale === "ja") {
      return a.sortKey.localeCompare(b.sortKey, "ja");
    }
    return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  });
}

export function getPartBrandSlug(brandName: string): string {
  return brandByName.get(brandName)?.slug ?? brandName.toLowerCase().replace(/\s+/g, "-");
}

export function getPartBrandUrl(brandName: string): string | undefined {
  return brandByName.get(brandName)?.url;
}

export function getPartBrandBySlug(slug: string): PartBrand | undefined {
  return partBrands.find((b) => b.slug === slug);
}
