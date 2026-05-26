import type { Part } from "./types";
import { ndOemParts } from "./oem-parts";
import { ndRoadsterParts } from "./nd-roadster-parts";

/** NDロードスター：手動キュレーション + 公式スクレイプ */
export const parts: Part[] = [...ndRoadsterParts, ...ndOemParts];

export function getPartBySlug(slug: string): Part | undefined {
  return parts.find((p) => p.slug === slug);
}

export function getPartById(id: string): Part | undefined {
  return parts.find((p) => p.id === id);
}
