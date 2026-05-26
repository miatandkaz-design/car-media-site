"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getCarModelName } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import {
  carModels,
  getProductBrandOptions,
  getProductCategoryOptions,
  manufacturers,
} from "@/lib/products/filters";
import { buildProductSearchParams, type ProductSearchFilters } from "@/lib/products/search";

type ProductSearchFormProps = {
  locale: Locale;
  dict: Dictionary;
  initial: ProductSearchFilters;
};

export function ProductSearchForm({ locale, dict, initial }: ProductSearchFormProps) {
  const router = useRouter();
  const ps = dict.productSearch;

  const [q, setQ] = useState(initial.q ?? "");
  const [car, setCar] = useState(initial.car ?? "");
  const [brand, setBrand] = useState(initial.brand ?? "");
  const [category, setCategory] = useState(initial.category ?? "");
  const [maker, setMaker] = useState(initial.maker ?? "");

  const applySearch = useCallback(
    (overrides?: Partial<ProductSearchFilters>) => {
      const params = buildProductSearchParams({
        q,
        car: car || undefined,
        brand: brand || undefined,
        category: category || undefined,
        maker: maker || undefined,
        page: 1,
        ...overrides,
      });
      const qs = params.toString();
      router.push(qs ? `/parts?${qs}` : "/parts");
    },
    [q, car, brand, category, maker, router],
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    applySearch();
  }

  function handleReset() {
    setQ("");
    setCar("");
    setBrand("");
    setCategory("");
    setMaker("");
    router.push("/parts");
  }

  const brandOptions = getProductBrandOptions();
  const categoryOptions = getProductCategoryOptions(locale);

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-4 sm:p-6"
    >
      <p className="mb-4 text-xs text-muted">{ps.searchHint}</p>

      <div className="space-y-4">
        <div>
          <label htmlFor="product-q" className="mb-1.5 block text-xs font-medium text-muted">
            {ps.keywordLabel}
          </label>
          <input
            id="product-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={ps.keywordPlaceholder}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect
            id="filter-maker"
            label={ps.filterMaker}
            value={maker}
            onChange={setMaker}
            allLabel={ps.all}
            options={manufacturers.map((m) => ({
              value: m.slug,
              label: m.name,
            }))}
          />
          <FilterSelect
            id="filter-car"
            label={ps.filterCar}
            value={car}
            onChange={setCar}
            allLabel={ps.all}
            options={carModels.map((c) => ({
              value: c.slug,
              label: getCarModelName(c, locale),
            }))}
          />
          <FilterSelect
            id="filter-brand"
            label={ps.filterBrand}
            value={brand}
            onChange={setBrand}
            allLabel={ps.all}
            options={brandOptions.map((b) => ({
              value: b.slug,
              label: b.name,
            }))}
          />
          <FilterSelect
            id="filter-category"
            label={ps.filterCategory}
            value={category}
            onChange={setCategory}
            allLabel={ps.all}
            options={categoryOptions.map((c) => ({
              value: c.slug,
              label: c.name,
            }))}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90"
          >
            {ps.searchButton}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted hover:border-foreground/30 hover:text-foreground"
          >
            {ps.resetButton}
          </button>
        </div>
      </div>
    </form>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  allLabel: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent"
      >
        <option value="">{allLabel}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
