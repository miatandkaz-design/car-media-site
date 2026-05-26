/** NDロードスター対象型式（比較表・スクレイプの適合条件） */
export const ND_ROADSTER_VARIANTS = [
  "ND5RC",
  "ND5RE",
  "NDERC",
  "NDERE",
] as const;

export const ND_VARIANT_FITMENT_LABEL = ND_ROADSTER_VARIANTS.join(" / ");

const VARIANT_PATTERN = /ND5RC|ND5RE|NDERC|NDERE/i;

/** 適合表記に対象型式が含まれるか */
export function mentionsNdVariant(fitment: string): boolean {
  return VARIANT_PATTERN.test(fitment);
}

function isNdOnlyCatalogUrl(url: string): boolean {
  return /page_id=14921|page_id=52443|passenger\/roadster\/accessories/i.test(
    url,
  );
}

/**
 * ND5RC / ND5RE / NDERC / NDERE への適合が確認できるか。
 * ND専用カタログの「全車」は4型式すべてに適合とみなす（NR-A単独は除外）。
 */
export function passesNdVariantFilter(
  fitment: string,
  contextUrl = "",
  source?: "autoexe" | "mazda",
): boolean {
  if (mentionsNdVariant(fitment)) {
    return true;
  }

  if (source === "mazda" && /roadster\/accessories/i.test(contextUrl)) {
    return true;
  }

  if (/全車/.test(fitment) && isNdOnlyCatalogUrl(contextUrl)) {
    if (/NR-A/.test(fitment) && !mentionsNdVariant(fitment)) {
      return false;
    }
    return true;
  }

  return false;
}

/** 車高調（コイルオーバー／サスキット）かどうか */
export function isCoiloverProduct(name: string, specs?: Record<string, string>): boolean {
  const ride = specs?.rideHeightAdjust ?? "";
  if (/全長調整|ネジ式車高調/.test(ride)) {
    return true;
  }
  if (/スプリング交換|純正ショック流用/.test(ride)) {
    return false;
  }

  const t = name;
  if (
    /ローダウンスプリング|プログレッシブスプリング|スタビライザ|スタビ(?!リング)|ブッシュ|タワーバー|ストラットタワー|アジャスタブルスタビ|サスペンションブッシュ|タイロッド|モーションコントロール|メンバーブレース|マスターバックブレース|ロアアームバー|ダンパーワイヤ/i.test(
      t,
    )
  ) {
    return false;
  }

  return /車高調|コイルオーバー|全長調整|HIPERMAX|SpecSR|street ZERO|B14 PSS|SUSTEC PRO CR|スポーツダンパー|ストリートスポーツサス|クラブスポーツサス・キット|サス・キット|Flex Z|Street Advance/i.test(
    t,
  );
}

/** 足回り（車高調以外） */
export function isChassisOtherProduct(name: string): boolean {
  return /ローダウンスプリング|プログレッシブスプリング|スタビライザ|スタビ(?!リング)|スプリング|ブッシュ|タワーバー|ストラット|サスペンション(?!キット)|足回り|ロアアーム|タイロッド|ダンパーワイヤ/i.test(
    name,
  );
}
