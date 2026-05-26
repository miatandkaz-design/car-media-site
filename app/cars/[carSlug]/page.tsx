import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarCategoryGrid } from "@/components/car/CarCategoryGrid";
import { carModels } from "@/lib/data";
import { carSiteComparePath, getCarSite } from "@/lib/car-sites/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCarModelName } from "@/lib/i18n/localized";
import { getLocale } from "@/lib/i18n/locale";

type PageProps = {
  params: Promise<{ carSlug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { carSlug } = await params;
  const car = carModels.find((c) => c.slug === carSlug);
  const locale = await getLocale();

  if (!car) return { title: "CarCustom" };

  const name = getCarModelName(car, locale);
  return {
    title: `${name} | CarCustom`,
    description: `${name}向けカスタムパーツの性能比較`,
  };
}

export default async function CarSiteHubPage({ params }: PageProps) {
  const { carSlug } = await params;
  const site = getCarSite(carSlug);
  const car = carModels.find((c) => c.slug === carSlug);

  if (!site || !car) {
    notFound();
  }

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const carName = getCarModelName(car, locale);

  return (
    <main id="main-content">
      <section
        className={`relative overflow-hidden border-b border-border bg-gradient-to-br ${car.gradient}`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,0.92)_0%,transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-medium text-zinc-400">{car.manufacturer}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">
            {carName}
          </h1>
          <p className="mt-4 max-w-xl text-base text-zinc-300">{car.tagline}</p>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">{dict.carSite.hubSubtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <CarCategoryGrid
          carSlug={carSlug}
          categories={site.categories}
          locale={locale}
          dict={dict}
        />

        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground">
            {dict.carSite.compareGuideTitle}
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
            {dict.carSite.compareGuideSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Link
            href={carSiteComparePath(carSlug)}
            className="mt-6 inline-flex rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-hover"
          >
            {dict.nav.compare}
          </Link>
        </section>
      </div>
    </main>
  );
}
