import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductPagination } from "@/components/products/ProductPagination";
import { ProductSearchForm } from "@/components/products/ProductSearchForm";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/locale";
import {
  parseProductSearchParams,
  searchProducts,
} from "@/lib/products/search";

/** 検索結果を短時間キャッシュ（Supabase 負荷軽減） */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "パーツ検索",
  description:
    "マツダ公式・AutoExe・HKS などの掲載商品を、車種・メーカー・カテゴリ・キーワードで検索。",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PartsSearchPage({ searchParams }: PageProps) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const ps = dict.productSearch;
  const resolved = await searchParams;
  const filters = parseProductSearchParams(resolved);
  const result = await searchProducts(filters);

  const showingFrom =
    result.total === 0 ? 0 : (result.page - 1) * result.pageSize + 1;
  const showingTo = Math.min(result.page * result.pageSize, result.total);

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="border-b border-border bg-surface/40">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{ps.title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">{ps.subtitle}</p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-surface" />}>
            <ProductSearchForm locale={locale} dict={dict} initial={filters} />
          </Suspense>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {result.total > 0 ? (
                <>
                  <span className="font-semibold text-foreground">{showingFrom}</span>
                  {" – "}
                  <span className="font-semibold text-foreground">{showingTo}</span>
                  {" / "}
                  <span className="font-semibold text-foreground">{result.total}</span>
                  {ps.resultsSuffix}
                  {result.totalPages > 1 && (
                    <span className="ml-2 text-xs">
                      （{ps.pageLabel} {result.page} / {result.totalPages}）
                    </span>
                  )}
                </>
              ) : (
                ps.noResults
              )}
            </p>
          </div>

          <ProductGrid products={result.products} locale={locale} dict={dict} />

          <ProductPagination
            dict={dict}
            filters={filters}
            page={result.page}
            totalPages={result.totalPages}
          />

          <p className="text-xs text-muted">{ps.sourceNote}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
