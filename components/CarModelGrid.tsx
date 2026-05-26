import Link from "next/link";
import type { CarModel } from "@/lib/data";
import { carSiteBasePath } from "@/lib/car-sites/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getCarModelName } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import { SectionHeading } from "./SectionHeading";

export function CarModelGrid({
  carModels,
  locale,
  dict,
}: {
  carModels: CarModel[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section id="cars" aria-labelledby="cars-heading" className="scroll-mt-24">
      <SectionHeading
        id="cars-heading"
        title={dict.home.browseByCar}
        description={
          locale === "en"
            ? "Open a dedicated site for your car model."
            : "車種を選ぶと、専用サイトでパーツを調べられます。"
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {carModels.map((car) => {
          const enabled = car.siteEnabled === true;
          const inner = (
            <>
              <div
                className={`relative aspect-[16/10] bg-gradient-to-br ${car.gradient} ${!enabled ? "opacity-60" : ""}`}
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,0.95)_0%,transparent_60%)]" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="mb-1 text-xs font-medium text-zinc-400">
                    {car.manufacturer}
                  </p>
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-accent">
                    {getCarModelName(car, locale)}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">{car.tagline}</p>
                  {!enabled && (
                    <p className="mt-2 inline-block rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
                      {dict.home.comingSoon}
                    </p>
                  )}
                </div>
              </div>
            </>
          );

          if (enabled) {
            return (
              <Link
                key={car.slug}
                href={carSiteBasePath(car.slug)}
                className="group relative overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
              >
                {inner}
              </Link>
            );
          }

          return (
            <div
              key={car.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-surface opacity-80"
              aria-disabled
            >
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}
