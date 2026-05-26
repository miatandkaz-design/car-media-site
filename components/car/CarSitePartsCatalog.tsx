"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CarSiteCategory } from "@/lib/car-sites/types";
import { carSiteComparePath } from "@/lib/car-sites/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getSiteCategoryName, t } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import { PartNameLink } from "@/components/parts/PartNameLink";
import { getBrandsForCarSite, searchPartsForCarSite } from "@/lib/parts/search";
import {
  formatManufacturerWarranty,
  formatSpecValue,
  sortParts,
  type SortDirection,
} from "@/lib/parts/spec-display";
import {
  getAllSpecKeysForParts,
  getSpecColumns,
} from "@/lib/parts/spec-columns";
import type { Part, SpecColumn } from "@/lib/parts/types";
import { useCompare } from "@/components/parts/CompareContext";

type CarSitePartsCatalogProps = {
  locale: Locale;
  dict: Dictionary;
  carSlug: string;
  siteCategory: CarSiteCategory;
};

type SortState = {
  key: string;
  direction: SortDirection;
} | null;

export function CarSitePartsCatalog({
  locale,
  dict,
  carSlug,
  siteCategory,
}: CarSitePartsCatalogProps) {
  const compare = useCompare();
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("");

  const filtered = useMemo(
    () =>
      searchPartsForCarSite(carSlug, siteCategory, {
        q: q || undefined,
        brand: brand || undefined,
      }),
    [carSlug, siteCategory, q, brand],
  );

  const specColumns =
    siteCategory.partCategories.length > 0
      ? siteCategory.partCategories.length === 1
        ? getSpecColumns(siteCategory.partCategories[0])
        : getAllSpecKeysForParts(siteCategory.partCategories)
      : [];

  const categoryLabel = getSiteCategoryName(siteCategory, locale);
  const compareHref = carSiteComparePath(carSlug);
  const brandOptions = useMemo(
    () => getBrandsForCarSite(carSlug, siteCategory),
    [carSlug, siteCategory],
  );

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-2xl border border-border bg-surface p-4 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <label htmlFor="parts-q" className="mb-1 block text-xs font-medium text-muted">
              {dict.parts.searchPlaceholder}
            </label>
            <input
              id="parts-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={dict.parts.searchPlaceholder}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label htmlFor="filter-brand" className="mb-1 block text-xs font-medium text-muted">
              {dict.parts.filterBrand}
            </label>
            <select
              id="filter-brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-accent"
            >
              <option value="">{dict.parts.all}</option>
              {brandOptions.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          {dict.parts.results}
          <span className="ml-1 text-xs">（{categoryLabel}）</span>
        </p>
        {compare.ids.length > 0 && (
          <Link
            href={compareHref}
            className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/20"
          >
            {dict.parts.viewCompare} ({compare.ids.length})
          </Link>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
          {siteCategory.partCategories.length === 0
            ? dict.carSite.emptyCategory
            : dict.parts.noResults}
        </p>
      ) : (
        <CarPartsTable
          parts={filtered}
          locale={locale}
          dict={dict}
          carSlug={carSlug}
          specColumns={specColumns}
        />
      )}

      <p className="text-xs text-muted">{dict.parts.sourceNote}</p>
    </div>
  );
}

function CarPartsTable({
  parts: rows,
  locale,
  dict,
  carSlug,
  specColumns,
}: {
  parts: Part[];
  locale: Locale;
  dict: Dictionary;
  carSlug: string;
  specColumns: SpecColumn[];
}) {
  const [sort, setSort] = useState<SortState>(null);

  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    return sortParts(rows, sort.key, sort.direction, specColumns, locale);
  }, [rows, sort, specColumns, locale]);

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (prev?.key !== key) {
        return { key, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return null;
    });
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-border bg-background/80 text-xs uppercase tracking-wider text-muted">
          <tr>
            <SortableHeader
              label={dict.table.partName}
              sortKey="name"
              sort={sort}
              onSort={toggleSort}
              sticky
            />
            <SortableHeader
              label={dict.table.brand}
              sortKey="brand"
              sort={sort}
              onSort={toggleSort}
            />
            <SortableHeader
              label={dict.table.manufacturerWarranty}
              sortKey="manufacturerWarranty"
              sort={sort}
              onSort={toggleSort}
            />
            {specColumns.map((col) => (
              <SortableHeader
                key={col.key}
                label={t(col.label, locale)}
                sortKey={col.key}
                sort={sort}
                onSort={toggleSort}
              />
            ))}
            <th className="px-4 py-3 font-semibold">{dict.table.actions}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {sortedRows.map((part) => (
            <tr key={part.id} className="bg-surface/40 hover:bg-surface-hover/40">
              <td className="sticky left-0 z-10 max-w-[280px] bg-surface/95 px-4 py-3 backdrop-blur">
                <PartNameLink
                  part={part}
                  locale={locale}
                  carSlug={carSlug}
                  className="block whitespace-nowrap font-medium text-foreground underline-offset-2 hover:text-accent hover:underline"
                />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-muted">{part.brand}</td>
              <td className="whitespace-nowrap px-4 py-3 text-foreground">
                {formatManufacturerWarranty(part, locale)}
              </td>
              {specColumns.map((col) => (
                <td key={col.key} className="whitespace-nowrap px-4 py-3 text-foreground">
                  {formatSpecValue(part, col, locale)}
                </td>
              ))}
              <td className="px-4 py-3">
                <CompareButton partId={part.id} dict={dict} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SortableHeader({
  label,
  sortKey,
  sort,
  onSort,
  sticky,
}: {
  label: string;
  sortKey: string;
  sort: SortState;
  onSort: (key: string) => void;
  sticky?: boolean;
}) {
  const active = sort?.key === sortKey;
  const indicator = !active ? "↕" : sort.direction === "asc" ? "↑" : "↓";

  return (
    <th
      className={
        sticky
          ? "sticky left-0 z-10 bg-background/95 px-4 py-3 font-semibold backdrop-blur"
          : "whitespace-nowrap px-4 py-3 font-semibold"
      }
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={`inline-flex items-center gap-1 text-left transition-colors hover:text-foreground ${
          active ? "text-accent" : ""
        }`}
      >
        <span>{label}</span>
        <span className="text-[10px] opacity-70" aria-hidden>
          {indicator}
        </span>
      </button>
    </th>
  );
}

function CompareButton({ partId, dict }: { partId: string; dict: Dictionary }) {
  const compare = useCompare();
  const selected = compare.has(partId);

  return (
    <button
      type="button"
      onClick={() => {
        if (selected) compare.remove(partId);
        else {
          const ok = compare.add(partId);
          if (!ok && compare.isFull) alert(dict.compare.maxItems);
        }
      }}
      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
        selected
          ? "border-accent bg-accent/20 text-accent"
          : "border-border text-muted hover:border-accent hover:text-accent"
      }`}
    >
      {selected ? dict.parts.inCompare : dict.parts.addCompare}
    </button>
  );
}
