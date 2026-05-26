/** @see lib/parts/nd-fitment.ts（スクレイプ用・ロジック同期） */
const ND_VARIANTS = ["ND5RC", "ND5RE", "NDERC", "NDERE"];
const VARIANT_PATTERN = /ND5RC|ND5RE|NDERC|NDERE/i;

const DEFAULT_FITMENT = ND_VARIANTS.join(" / ");

function mentionsNdVariant(fitment) {
  return VARIANT_PATTERN.test(fitment || "");
}

function isNdOnlyCatalogUrl(url) {
  return /page_id=14921|page_id=52443|passenger\/roadster\/accessories/i.test(
    url || "",
  );
}

function passesNdVariantFilter(fitment, contextUrl = "", source) {
  if (mentionsNdVariant(fitment)) return true;
  if (source === "mazda" && /roadster\/accessories/i.test(contextUrl)) return true;
  if (/全車/.test(fitment || "") && isNdOnlyCatalogUrl(contextUrl)) {
    if (/NR-A/.test(fitment) && !mentionsNdVariant(fitment)) return false;
    return true;
  }
  return false;
}

function isCoiloverName(name) {
  if (
    /ローダウンスプリング|プログレッシブスプリング|スタビライザ|スタビ(?!リング)|ブッシュ|タワーバー|ストラットタワー|アジャスタブルスタビ|サスペンションブッシュ|タイロッド|モーションコントロール|メンバーブレース|マスターバックブレース|ロアアームバー|ダンパーワイヤ/i.test(
      name,
    )
  ) {
    return false;
  }
  return /車高調|コイルオーバー|全長調整|HIPERMAX|SpecSR|street ZERO|B14 PSS|SUSTEC PRO CR|スポーツダンパー|ストリートスポーツサス|クラブスポーツサス・キット|サス・キット|Flex Z|Street Advance/i.test(
    name,
  );
}

module.exports = {
  ND_VARIANTS,
  DEFAULT_FITMENT,
  passesNdVariantFilter,
  isCoiloverName,
};
