import { carModels } from "@/lib/data";
import { createStaticClient } from "@/lib/supabase/static";
import type { Product } from "@/types/database";
import { buildProductMeta } from "./meta";
import { getCarSlugsForManufacturer } from "./filters";

export const PRODUCTS_PAGE_SIZE = 24;

export type ProductSearchFilters = {
  q?: string;
  car?: string;
  brand?: string;
  category?: string;
  maker?: string;
  page?: number;
};

export type ProductSearchResult = {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

function escapeIlike(value: string): string {
  return value.replace(/[%_\\]/g, "\\$&");
}

function normalizePage(page?: number): number {
  const n = page ?? 1;
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}

function matchesFilters(
  row: Product,
  filters: ProductSearchFilters,
  carSlugsForMaker: string[],
): boolean {
  if (filters.q) {
    const q = filters.q.trim().toLowerCase();
    if (!row.title.toLowerCase().includes(q)) return false;
  }
  if (filters.car && row.car_slug !== filters.car) return false;
  if (filters.brand && row.brand_slug !== filters.brand) return false;
  if (filters.category && row.category_slug !== filters.category) return false;
  if (filters.maker && carSlugsForMaker.length > 0) {
    if (!row.car_slug || !carSlugsForMaker.includes(row.car_slug)) return false;
  }
  return true;
}

function enrichRow(row: Product): Product {
  if (row.brand_slug && row.category_slug) return row;
  const meta = buildProductMeta(row);
  return {
    ...row,
    brand_slug: row.brand_slug ?? meta.brand_slug,
    car_slug: row.car_slug ?? meta.car_slug,
    category_slug: row.category_slug ?? meta.category_slug,
  };
}

async function searchWithColumns(
  filters: ProductSearchFilters,
  page: number,
): Promise<ProductSearchResult | null> {
  const supabase = createStaticClient();
  const from = (page - 1) * PRODUCTS_PAGE_SIZE;
  const to = from + PRODUCTS_PAGE_SIZE - 1;

  let query = supabase
    .from("products")
    .select(
      "id, title, product_url, image_url, car_slug, brand_slug, category_slug, created_at",
      { count: "exact" },
    );

  if (filters.q?.trim()) {
    query = query.ilike("title", `%${escapeIlike(filters.q.trim())}%`);
  }
  if (filters.car) query = query.eq("car_slug", filters.car);
  if (filters.brand) query = query.eq("brand_slug", filters.brand);
  if (filters.category) query = query.eq("category_slug", filters.category);

  if (filters.maker) {
    const carSlugs = getCarSlugsForManufacturer(filters.maker);
    if (carSlugs.length === 0) {
      return { products: [], total: 0, page, pageSize: PRODUCTS_PAGE_SIZE, totalPages: 0 };
    }
    query = query.in("car_slug", carSlugs);
  }

  const { data, error, count } = await query
    .order("title", { ascending: true })
    .range(from, to);

  if (error) {
    if (
      error.message.includes("car_slug") ||
      error.message.includes("brand_slug") ||
      error.message.includes("category_slug")
    ) {
      return null;
    }
    throw new Error(error.message);
  }

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PAGE_SIZE));

  return {
    products: (data ?? []) as Product[],
    total,
    page,
    pageSize: PRODUCTS_PAGE_SIZE,
    totalPages,
  };
}

async function searchInMemory(
  filters: ProductSearchFilters,
  page: number,
): Promise<ProductSearchResult> {
  const supabase = createStaticClient();
  const carSlugsForMaker = filters.maker
    ? getCarSlugsForManufacturer(filters.maker)
    : [];

  const pageSize = 1000;
  const all: Product[] = [];
  let offset = 0;

  while (true) {
    const { data, error } = await supabase
      .from("products")
      .select("id, title, product_url, image_url, created_at")
      .order("title", { ascending: true })
      .range(offset, offset + pageSize - 1);

    if (error) throw new Error(error.message);
    if (!data?.length) break;

    for (const row of data) {
      all.push(enrichRow(row as Product));
    }
    if (data.length < pageSize) break;
    offset += pageSize;
  }

  const filtered = all.filter((row) => matchesFilters(row, filters, carSlugsForMaker));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const from = (safePage - 1) * PRODUCTS_PAGE_SIZE;

  return {
    products: filtered.slice(from, from + PRODUCTS_PAGE_SIZE),
    total,
    page: safePage,
    pageSize: PRODUCTS_PAGE_SIZE,
    totalPages,
  };
}

export async function searchProducts(
  filters: ProductSearchFilters,
): Promise<ProductSearchResult> {
  const page = normalizePage(filters.page);
  const withColumns = await searchWithColumns(filters, page);
  if (withColumns) return withColumns;
  return searchInMemory(filters, page);
}

export function buildProductSearchParams(filters: ProductSearchFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.car) params.set("car", filters.car);
  if (filters.brand) params.set("brand", filters.brand);
  if (filters.category) params.set("category", filters.category);
  if (filters.maker) params.set("maker", filters.maker);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
  return params;
}

export function parseProductSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): ProductSearchFilters {
  const pick = (key: string) => {
    const v = searchParams[key];
    return typeof v === "string" ? v : Array.isArray(v) ? v[0] : undefined;
  };

  const pageRaw = pick("page");
  const page = pageRaw ? Number.parseInt(pageRaw, 10) : 1;

  return {
    q: pick("q"),
    car: pick("car"),
    brand: pick("brand"),
    category: pick("category"),
    maker: pick("maker"),
    page: Number.isFinite(page) ? page : 1,
  };
}

export function getCarLabel(carSlug: string | null | undefined): string | null {
  if (!carSlug) return null;
  return carModels.find((c) => c.slug === carSlug)?.name ?? carSlug;
}
