/** 商品 URL / タイトルから検索用メタデータを推定 */

const HKS_SEGMENT_TO_CATEGORY: Record<string, string> = {
  suspension: "suspension",
  exhaust: "intake-exhaust",
  intake: "intake-exhaust",
  "forced-induction": "intake-exhaust",
  electronics: "ecu",
  oil: "oil",
  cooling: "reinforcement",
  engine: "reinforcement",
  aero: "chassis-other",
  brake: "chassis-other",
  clutch: "chassis-other",
  drivetrain: "reinforcement",
  chassis: "chassis-other",
  seats: "seats",
  monitor: "ecu",
};

export function inferBrandSlug(productUrl: string): string {
  const u = productUrl.toLowerCase();
  if (u.includes("autoexe.co.jp")) return "autoexe";
  if (u.includes("mazda.co.jp")) return "mazda-genuine";
  if (u.includes("hks-power.co.jp")) return "hks";
  return "other";
}

export function inferCarSlug(productUrl: string, title: string): string | null {
  const text = `${title} ${productUrl}`.toLowerCase();

  if (
    /roadster|nd5rc|nd5re|nderc|ndere|nd-roadster|mazda\.co\.jp\/cars\/passenger\/roadster/.test(
      text,
    )
  ) {
    return "nd-roadster";
  }
  if (/gr86|zn8/.test(text)) return "gr86";
  if (/\bbrz\b|zc6|zd8/.test(text)) return "brz";
  if (/civic|シビック|fk8|fl5|fe1/.test(text)) return "civic";
  if (/swift\s*sport|スイフトスポーツ|zc33s|zc31s/.test(text)) {
    return "swift-sport";
  }

  if (
    productUrl.includes("autoexe.co.jp") ||
    productUrl.includes("mazda.co.jp/cars/passenger/roadster")
  ) {
    return "nd-roadster";
  }

  return null;
}

export function inferCategorySlug(productUrl: string, title: string): string {
  const path = productUrl.toLowerCase();
  const text = title.toLowerCase();

  const hksSeg = path.match(/hks-power\.co\.jp\/product\/([^/]+)/)?.[1];
  if (hksSeg && HKS_SEGMENT_TO_CATEGORY[hksSeg]) {
    return HKS_SEGMENT_TO_CATEGORY[hksSeg];
  }

  if (/車高調|コイルオーバー|サスペンション|damper|shock|スプリングセット/.test(text)) {
    return "suspension";
  }
  if (/マフラー|エキゾースト|exhaust|インテーク|intake|触媒/.test(text)) {
    return "intake-exhaust";
  }
  if (/スプリング|スタビ|ブッシュ|ロールバー|ストラット|タワーバー|足回り/.test(text)) {
    return "chassis-other";
  }
  if (/シート|seat/.test(text)) {
    return "seats";
  }
  if (/ecu|燃調|ブースト|モニター|メーター|f-con|evc/.test(text)) {
    return "ecu";
  }
  if (/オイル|oil|オイルクーラー/.test(text)) {
    return "oil";
  }
  if (/クーラー|冷却|radiator|インタークーラー|エンジン/.test(text)) {
    return "reinforcement";
  }
  if (/エアロ|ウィング|スポイラー|バンパー|ボンネット|スタイリング/.test(text)) {
    return "chassis-other";
  }
  if (/led|ライト|ランプ|フォグ/.test(text)) {
    return "chassis-other";
  }

  return "other";
}

export function buildProductMeta(row: {
  title: string;
  product_url: string;
}): {
  brand_slug: string;
  car_slug: string | null;
  category_slug: string;
} {
  return {
    brand_slug: inferBrandSlug(row.product_url),
    car_slug: inferCarSlug(row.product_url, row.title),
    category_slug: inferCategorySlug(row.product_url, row.title),
  };
}
