import Link from "next/link";
import type { Category } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getCategoryName } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import { SectionHeading } from "./SectionHeading";

export function CategoryGrid({
  categories,
  locale,
  dict,
}: {
  categories: Category[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="categories-heading"
        title={dict.home.browseByCategory}
        description={
          locale === "en"
            ? "Browse parts by customization category."
            : "カスタムパーツのジャンル別に性能データを探せます。"
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/parts?category=${category.slug}`}
            className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-all hover:border-accent/50 hover:bg-surface-hover"
          >
            <span
              className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-lg text-accent transition-colors group-hover:bg-accent group-hover:text-white"
              aria-hidden
            >
              {category.icon}
            </span>
            <h3 className="mb-1.5 text-base font-bold transition-colors group-hover:text-accent">
              {getCategoryName(category, locale)}
            </h3>
            <p className="text-xs leading-relaxed text-muted">
              {category.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
