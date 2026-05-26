import Link from "next/link";
import type { CarSiteCategory } from "@/lib/car-sites/types";
import { carSiteBrandsPath, carSiteCategoryPath } from "@/lib/car-sites/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getSiteCategoryName } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";

export function CarCategoryGrid({
  carSlug,
  categories,
  locale,
  dict,
}: {
  carSlug: string;
  categories: CarSiteCategory[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section aria-labelledby="car-categories-heading">
      <h2
        id="car-categories-heading"
        className="mb-6 text-2xl font-bold tracking-tight text-foreground"
      >
        {dict.carSite.browseCategories}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={carSiteCategoryPath(carSlug, category.slug)}
            className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-all hover:border-accent/50 hover:bg-surface-hover"
          >
            <span
              className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-lg text-accent transition-colors group-hover:bg-accent group-hover:text-white"
              aria-hidden
            >
              {category.icon}
            </span>
            <h3 className="text-base font-bold transition-colors group-hover:text-accent">
              {getSiteCategoryName(category, locale)}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {category.description}
            </p>
          </Link>
        ))}

        <Link
          href={carSiteBrandsPath(carSlug)}
          className="group flex flex-col rounded-xl border border-dashed border-border bg-surface/50 p-5 transition-all hover:border-accent/50 hover:bg-surface-hover"
        >
          <span
            className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background text-lg text-muted transition-colors group-hover:border-accent group-hover:text-accent"
            aria-hidden
          >
            ★
          </span>
          <h3 className="text-base font-bold transition-colors group-hover:text-accent">
            {locale === "en" ? "Brands" : "メーカー一覧"}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            {dict.carSite.brandsDescription}
          </p>
        </Link>
      </div>
    </section>
  );
}
