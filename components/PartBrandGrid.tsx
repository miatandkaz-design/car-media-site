import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { getSortedPartBrands } from "@/lib/parts/brands";
import { SectionHeading } from "./SectionHeading";

export function PartBrandGrid({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const brands = getSortedPartBrands(locale);

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="scroll-mt-24"
    >
      <SectionHeading id="brands-heading" title={dict.home.browseByBrand} />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/parts?brand=${brand.slug}`}
            className="group flex flex-col items-center rounded-xl border border-border bg-surface px-4 py-6 text-center transition-all hover:border-accent/50 hover:bg-surface-hover"
          >
            <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background text-lg font-bold text-foreground transition-colors group-hover:border-accent group-hover:text-accent">
              {brand.name.charAt(0)}
            </span>
            <h3 className="text-sm font-bold transition-colors group-hover:text-accent">
              {brand.name}
            </h3>
            <p className="mt-2 text-[11px] text-muted group-hover:text-accent">
              {locale === "en" ? "View parts →" : "パーツを見る →"}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
