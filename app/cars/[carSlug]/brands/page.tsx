import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CarBrandsList } from "@/components/car/CarBrandsList";
import { carModels } from "@/lib/data";
import { getCarSite } from "@/lib/car-sites/config";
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

  return {
    title: `${getCarModelName(car, locale)} - メーカー一覧 | CarCustom`,
  };
}

export default async function CarBrandsPage({ params }: PageProps) {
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
    <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8">
        <p className="text-sm text-muted">{carName}</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          {dict.carSite.brandsPageTitle}
        </h1>
      </header>

      <CarBrandsList carSlug={carSlug} locale={locale} dict={dict} />
    </main>
  );
}
