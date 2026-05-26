import { t } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import type { Part, SpecColumn } from "./types";

export function formatManufacturerWarranty(
  part: Part,
  locale: Locale,
): string {
  if (!part.manufacturerWarranty) return "—";
  return t(part.manufacturerWarranty, locale);
}

export function formatSpecValue(
  part: Part,
  col: SpecColumn,
  locale: Locale,
): string {
  if (col.pair) {
    const front = part.specs[col.pair.front];
    const rear = part.specs[col.pair.rear];
    if (!front && !rear) return "—";
    const unit = col.unit ? ` ${t(col.unit, locale)}` : "";
    const sep = locale === "en" ? " / " : "／";
    if (front && rear) return `${front}${sep}${rear}${unit}`;
    return `${front || rear}${unit}`;
  }

  const val = part.specs[col.key];
  if (!val) return "—";
  return col.unit ? `${val} ${t(col.unit, locale)}` : val;
}

function parseLeadingNumber(value: string): number | null {
  const match = value.replace(/,/g, "").match(/-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

export function getSpecSortValue(
  part: Part,
  col: SpecColumn,
  locale: Locale,
): string | number {
  if (col.pair) {
    const front = part.specs[col.pair.front] ?? "";
    const rear = part.specs[col.pair.rear] ?? "";
    const n =
      parseLeadingNumber(front) ??
      parseLeadingNumber(rear) ??
      null;
    if (n !== null) return n;
    return `${front}${rear}`;
  }

  const val = part.specs[col.key] ?? "";
  const n = parseLeadingNumber(val);
  return n ?? val;
}

export type SortDirection = "asc" | "desc";

export function compareSortValues(
  a: string | number,
  b: string | number,
  direction: SortDirection,
): number {
  const mul = direction === "asc" ? 1 : -1;

  if (typeof a === "number" && typeof b === "number") {
    return (a - b) * mul;
  }
  if (typeof a === "number" && typeof b !== "number") {
    return -1 * mul;
  }
  if (typeof a !== "number" && typeof b === "number") {
    return 1 * mul;
  }

  return String(a).localeCompare(String(b), "ja", {
    numeric: true,
    sensitivity: "base",
  }) * mul;
}

export function sortParts(
  parts: Part[],
  sortKey: string,
  direction: SortDirection,
  specColumns: SpecColumn[],
  locale: Locale,
): Part[] {
  const col = specColumns.find((c) => c.key === sortKey);

  return [...parts].sort((a, b) => {
    let av: string | number;
    let bv: string | number;

    if (sortKey === "name") {
      av = t(a.name, locale);
      bv = t(b.name, locale);
    } else if (sortKey === "brand") {
      av = a.brand;
      bv = b.brand;
    } else if (sortKey === "manufacturerWarranty") {
      av = formatManufacturerWarranty(a, locale);
      bv = formatManufacturerWarranty(b, locale);
    } else if (col) {
      av = getSpecSortValue(a, col, locale);
      bv = getSpecSortValue(b, col, locale);
    } else {
      av = "";
      bv = "";
    }

    return compareSortValues(av, bv, direction);
  });
}
