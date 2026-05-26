import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { buildProductSearchParams, type ProductSearchFilters } from "@/lib/products/search";

type ProductPaginationProps = {
  dict: Dictionary;
  filters: ProductSearchFilters;
  page: number;
  totalPages: number;
};

export function ProductPagination({
  dict,
  filters,
  page,
  totalPages,
}: ProductPaginationProps) {
  const ps = dict.productSearch;

  if (totalPages <= 1) return null;

  const pages = buildPageList(page, totalPages);

  function hrefFor(p: number) {
    const params = buildProductSearchParams({ ...filters, page: p });
    const qs = params.toString();
    return qs ? `/parts?${qs}` : "/parts";
  }

  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-2"
      aria-label={ps.paginationLabel}
    >
      {page > 1 ? (
        <PageLink href={hrefFor(page - 1)} label={ps.prevPage} />
      ) : (
        <span className="rounded-lg border border-border/50 px-3 py-2 text-sm text-zinc-600">
          {ps.prevPage}
        </span>
      )}

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`ellipsis-${i}`} className="px-1 text-muted">
            …
          </span>
        ) : (
          <PageLink
            key={p}
            href={hrefFor(p)}
            label={String(p)}
            active={p === page}
          />
        ),
      )}

      {page < totalPages ? (
        <PageLink href={hrefFor(page + 1)} label={ps.nextPage} />
      ) : (
        <span className="rounded-lg border border-border/50 px-3 py-2 text-sm text-zinc-600">
          {ps.nextPage}
        </span>
      )}
    </nav>
  );
}

function PageLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        active
          ? "rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-white"
          : "rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:border-accent/50 hover:text-accent"
      }
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

function buildPageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "…")[] = [1];
  if (current > 3) pages.push("…");
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
    pages.push(p);
  }
  if (current < total - 2) pages.push("…");
  pages.push(total);
  return pages;
}
