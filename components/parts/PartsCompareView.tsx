"use client";

import Link from "next/link";
import { PartNameLink } from "@/components/parts/PartNameLink";
import { carModels } from "@/lib/data";
import { getSiteCategoryForPart } from "@/lib/parts/search";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getCarModelName, getSiteCategoryName, t } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import { getPartsByIds } from "@/lib/parts/search";
import {
  getAllSpecKeysForParts,
  getSpecColumns,
} from "@/lib/parts/spec-columns";
import type { PartCategorySlug } from "@/lib/parts/types";
import { useCompare } from "./CompareContext";

type PartsCompareViewProps = {
  locale: Locale;
  dict: Dictionary;
  carSlug?: string;
  catalogHref?: string;
};

export function PartsCompareView({
  locale,
  dict,
  carSlug = "nd-roadster",
  catalogHref = "/cars/nd-roadster",
}: PartsCompareViewProps) {
  const compare = useCompare();
  const selectedParts = getPartsByIds(compare.ids);

  if (selectedParts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border px-6 py-16 text-center">
        <p className="text-sm text-muted">{dict.compare.empty}</p>
        <Link
          href={catalogHref}
          className="mt-4 inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
        >
          {dict.compare.backToCatalog}
        </Link>
      </div>
    );
  }

  const categoriesInCompare = [
    ...new Set(selectedParts.map((p) => p.categorySlug)),
  ] as PartCategorySlug[];

  const sameCategory = categoriesInCompare.length === 1;
  const specRows = sameCategory
    ? getSpecColumns(categoriesInCompare[0])
    : getAllSpecKeysForParts(categoriesInCompare);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {selectedParts.length} {locale === "en" ? "items" : "件"}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => compare.clear()}
            className="rounded-lg border border-border px-4 py-2 text-sm text-muted hover:text-foreground"
          >
            {dict.compare.clearAll}
          </button>
          <Link
            href={catalogHref}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted hover:border-accent hover:text-accent"
          >
            {dict.compare.backToCatalog}
          </Link>
        </div>
      </div>

      {!sameCategory && (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
          {locale === "en"
            ? "Mixed categories: showing combined spec fields. Compare same-category parts for clearer results."
            : "カテゴリが混在しています。同じカテゴリのパーツを選ぶと比較しやすくなります。"}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border bg-background/80">
            <tr>
              <th className="sticky left-0 z-10 bg-background/95 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted backdrop-blur">
                {dict.compare.spec}
              </th>
              {selectedParts.map((part) => (
                <th
                  key={part.id}
                  className="min-w-[160px] px-4 py-3 align-bottom"
                >
                  <PartNameLink
                    part={part}
                    locale={locale}
                    carSlug={carSlug}
                    className="font-bold text-foreground underline-offset-2 hover:text-accent hover:underline"
                  />
                  <p className="mt-0.5 text-xs text-muted">{part.brand}</p>
                  <button
                    type="button"
                    onClick={() => compare.remove(part.id)}
                    className="mt-2 text-[11px] text-accent hover:underline"
                  >
                    {dict.compare.remove}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <CompareRow
              label={dict.table.category}
              values={selectedParts.map((part) => {
                const cat = getSiteCategoryForPart(carSlug, part);
                return cat ? getSiteCategoryName(cat, locale) : part.categorySlug;
              })}
            />
            <CompareRow
              label={dict.table.car}
              values={selectedParts.map((part) =>
                part.carModelSlugs
                  .map((slug) => {
                    const car = carModels.find((c) => c.slug === slug);
                    return car ? getCarModelName(car, locale) : slug;
                  })
                  .join(", "),
              )}
            />
            {specRows.map((col) => (
              <CompareRow
                key={col.key}
                label={t(col.label, locale)}
                values={selectedParts.map((part) => {
                  const val = part.specs[col.key];
                  if (!val) return "—";
                  return col.unit ? `${val} ${t(col.unit, locale)}` : val;
                })}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompareRow({
  label,
  values,
}: {
  label: string;
  values: string[];
}) {
  return (
    <tr className="bg-surface/30">
      <td className="sticky left-0 z-10 bg-surface/95 px-4 py-3 text-xs font-semibold text-muted backdrop-blur">
        {label}
      </td>
      {values.map((value, i) => (
        <td key={i} className="px-4 py-3 text-foreground">
          {value}
        </td>
      ))}
    </tr>
  );
}
