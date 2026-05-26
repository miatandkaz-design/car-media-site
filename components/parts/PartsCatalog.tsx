"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, carModels } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getCategoryName, getCarModelName, t } from "@/lib/i18n/localized";
import { getPartBrandUrl, getSortedPartBrands } from "@/lib/parts/brands";
import type { Locale } from "@/lib/i18n/types";
import { isSearchSubmitted, searchParts } from "@/lib/parts/search";
import { getSpecColumns } from "@/lib/parts/spec-columns";
import type { Part, PartCategorySlug } from "@/lib/parts/types";
import { useCompare } from "./CompareContext";

type PartsCatalogProps = {
  locale: Locale;
  dict: Dictionary;
};

export function PartsCatalog({ locale, dict }: PartsCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const compare = useCompare();

  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("");
  const [car, setCar] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    setQ(searchParams.get("q") ?? "");
    setBrand(searchParams.get("brand") ?? searchParams.get("maker") ?? "");
    setCar(searchParams.get("car") ?? "");
    setCategory(searchParams.get("category") ?? "");
  }, [searchParams]);

  const searched = isSearchSubmitted({
    search: searchParams.get("search"),
    car: searchParams.get("car"),
  });

  const filtered = useMemo(() => {
    if (!searched) return [];
    const carSlug = searchParams.get("car") ?? "";
    return searchParts({
      q: searchParams.get("q") ?? undefined,
      brand: searchParams.get("brand") ?? searchParams.get("maker") ?? undefined,
      car: carSlug,
      category: searchParams.get("category") ?? undefined,
    });
  }, [searched, searchParams]);

  const activeCategory = (searchParams.get("category") ?? "") as PartCategorySlug | "";
  const specColumns = activeCategory ? getSpecColumns(activeCategory) : [];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!car.trim()) {
      alert(dict.parts.carRequired);
      return;
    }

    const params = new URLSearchParams();
    params.set("search", "1");
    params.set("car", car.trim());
    if (q.trim()) params.set("q", q.trim());
    if (brand) params.set("brand", brand);
    if (category) params.set("category", category);
    router.push(`/parts?${params.toString()}`);
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSearchSubmit}
        className="rounded-2xl border border-border bg-surface p-4 sm:p-6"
      >
        <p className="mb-4 text-xs text-muted">{dict.parts.searchHint}</p>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <label htmlFor="parts-q" className="sr-only">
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

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
            <FilterSelect
              id="filter-brand"
              label={dict.parts.filterBrand}
              value={brand}
              onChange={setBrand}
              options={getSortedPartBrands(locale).map((b) => ({
                value: b.slug,
                label: b.name,
              }))}
              allLabel={dict.parts.all}
            />
            <FilterSelect
              id="filter-car"
              label={dict.parts.filterCar}
              value={car}
              onChange={setCar}
              required
              options={carModels.map((c) => ({
                value: c.slug,
                label: getCarModelName(c, locale),
              }))}
              allLabel={dict.parts.selectCar}
            />
            <FilterSelect
              id="filter-category"
              label={dict.parts.filterCategory}
              value={category}
              onChange={setCategory}
              options={categories.map((c) => ({
                value: c.slug,
                label: getCategoryName(c, locale),
              }))}
              allLabel={dict.parts.all}
            />
          </div>

          <div className="flex items-end lg:col-span-1">
            <button
              type="submit"
              className="w-full rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-red-600"
            >
              {locale === "en" ? "Search" : "検索"}
            </button>
          </div>
        </div>
      </form>

      {!searched && (
        <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
          {dict.parts.beforeSearch}
        </p>
      )}

      {searched && (
        <>
          {!activeCategory && filtered.length > 0 && (
            <p className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-2 text-xs text-muted">
              {dict.parts.categoryHint}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
              {dict.parts.results}
              {car && (() => {
                const model = carModels.find((c) => c.slug === searchParams.get("car"));
                return model ? (
                  <span className="ml-1 text-xs">
                    （{getCarModelName(model, locale)}）
                  </span>
                ) : null;
              })()}
            </p>
            {compare.ids.length > 0 && (
              <Link
                href="/parts/compare"
                className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/20"
              >
                {dict.parts.viewCompare} ({compare.ids.length})
              </Link>
            )}
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
              {dict.parts.noResults}
            </p>
          ) : (
            <PartsTable
              parts={filtered}
              locale={locale}
              dict={dict}
              specColumns={specColumns}
              activeCategory={activeCategory}
            />
          )}
        </>
      )}

      <p className="text-xs text-muted">{dict.parts.sourceNote}</p>
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  allLabel,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  allLabel: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-muted">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </label>
      <select
        id={id}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-accent"
      >
        <option value="">{required ? allLabel : allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function PartsTable({
  parts: rows,
  locale,
  dict,
  specColumns,
  activeCategory,
}: {
  parts: Part[];
  locale: Locale;
  dict: Dictionary;
  specColumns: ReturnType<typeof getSpecColumns>;
  activeCategory: PartCategorySlug | "";
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-border bg-background/80 text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="sticky left-0 z-10 bg-background/95 px-4 py-3 font-semibold backdrop-blur">
              {dict.table.partName}
            </th>
            <th className="px-4 py-3 font-semibold">{dict.table.brand}</th>
            <th className="px-4 py-3 font-semibold">{dict.table.category}</th>
            {specColumns.map((col) => (
              <th key={col.key} className="whitespace-nowrap px-4 py-3 font-semibold">
                {t(col.label, locale)}
              </th>
            ))}
            {!activeCategory && (
              <th className="px-4 py-3 font-semibold">{dict.table.car}</th>
            )}
            <th className="px-4 py-3 font-semibold">{dict.table.actions}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((part) => {
            const cat = categories.find((c) => c.slug === part.categorySlug);

            return (
              <tr key={part.id} className="bg-surface/40 hover:bg-surface-hover/40">
                <td className="sticky left-0 z-10 bg-surface/95 px-4 py-3 backdrop-blur">
                  <PartNameLink part={part} locale={locale} />
                </td>
                <td className="px-4 py-3 text-muted">{part.brand}</td>
                <td className="whitespace-nowrap px-4 py-3 text-muted">
                  {cat ? getCategoryName(cat, locale) : part.categorySlug}
                </td>
                {specColumns.map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-4 py-3 text-foreground">
                    {part.specs[col.key] ?? "—"}
                    {part.specs[col.key] && col.unit
                      ? ` ${t(col.unit, locale)}`
                      : ""}
                  </td>
                ))}
                {!activeCategory && (
                  <td className="max-w-[160px] px-4 py-3 text-xs text-muted">
                    {part.carModelSlugs
                      .map((slug) => {
                        const model = carModels.find((c) => c.slug === slug);
                        return model ? getCarModelName(model, locale) : slug;
                      })
                      .join(", ")}
                  </td>
                )}
                <td className="px-4 py-3">
                  <CompareButton partId={part.id} dict={dict} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function PartNameLink({
  part,
  locale,
}: {
  part: Part;
  locale: Locale;
}) {
  const url = getPartBrandUrl(part.brand);
  const label = t(part.name, locale);

  if (!url) {
    return <p className="font-medium text-foreground">{label}</p>;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-foreground underline-offset-2 hover:text-accent hover:underline"
      title={part.brand}
    >
      {label}
    </a>
  );
}

function CompareButton({
  partId,
  dict,
}: {
  partId: string;
  dict: Dictionary;
}) {
  const compare = useCompare();
  const selected = compare.has(partId);

  return (
    <button
      type="button"
      onClick={() => {
        if (selected) {
          compare.remove(partId);
        } else {
          const ok = compare.add(partId);
          if (!ok && compare.isFull) {
            alert(dict.compare.maxItems);
          }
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
