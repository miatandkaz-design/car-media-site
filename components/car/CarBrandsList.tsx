import { getBrandsForCar } from "@/lib/parts/search";
import { getSortedPartBrands } from "@/lib/parts/brands";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";

export function CarBrandsList({
  carSlug,
  locale,
  dict,
}: {
  carSlug: string;
  locale: Locale;
  dict: Dictionary;
}) {
  const brandNamesOnCar = new Set(getBrandsForCar(carSlug));
  const brands = getSortedPartBrands(locale).filter((b) =>
    brandNamesOnCar.has(b.name),
  );

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">{dict.carSite.brandsIntro}</p>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {brands.map((brand) => (
          <a
            key={brand.slug}
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center rounded-xl border border-border bg-surface px-4 py-6 text-center transition-all hover:border-accent/50 hover:bg-surface-hover"
          >
            <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background text-lg font-bold text-foreground transition-colors group-hover:border-accent group-hover:text-accent">
              {brand.name.charAt(0)}
            </span>
            <h3 className="text-sm font-bold transition-colors group-hover:text-accent">
              {brand.name}
            </h3>
            <p className="mt-2 text-[11px] text-muted">
              {locale === "en" ? "Official site →" : "公式サイト →"}
            </p>
          </a>
        ))}
      </div>

      {brands.length === 0 && (
        <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
          {dict.parts.noResults}
        </p>
      )}
    </div>
  );
}
