import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CarSitePartsCatalog } from "@/components/car/CarSitePartsCatalog";
import { carModels } from "@/lib/data";
import {
  BRANDS_NAV_SLUG,
  getCarSite,
  getSiteCategory,
  isCarSiteCategorySlug,
} from "@/lib/car-sites/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getCarModelName,
  getSiteCategoryName,
} from "@/lib/i18n/localized";
import { getLocale } from "@/lib/i18n/locale";

type PageProps = {
  params: Promise<{ carSlug: string; categorySlug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { carSlug, categorySlug } = await params;
  const siteCategory = getSiteCategory(carSlug, categorySlug);
  const car = carModels.find((c) => c.slug === carSlug);
  const locale = await getLocale();

  if (!siteCategory || !car) return { title: "CarCustom" };

  const carName = getCarModelName(car, locale);
  const catName = getSiteCategoryName(siteCategory, locale);

  return {
    title: `${carName} - ${catName} | CarCustom`,
  };
}

export default async function CarCategoryPage({ params }: PageProps) {
  const { carSlug, categorySlug } = await params;

  if (categorySlug === BRANDS_NAV_SLUG) {
    notFound();
  }

  if (!isCarSiteCategorySlug(categorySlug)) {
    notFound();
  }

  const site = getCarSite(carSlug);
  const siteCategory = getSiteCategory(carSlug, categorySlug);
  const car = carModels.find((c) => c.slug === carSlug);

  if (!site || !siteCategory || !car) {
    notFound();
  }

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const carName = getCarModelName(car, locale);
  const catName = getSiteCategoryName(siteCategory, locale);

  return (
    <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8">
        <p className="text-sm text-muted">{carName}</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          {catName}
        </h1>
        <p className="mt-2 text-muted">{siteCategory.description}</p>
      </header>

      <Suspense
        fallback={
          <p className="text-sm text-muted">{locale === "en" ? "Loading…" : "読み込み中…"}</p>
        }
      >
        <CarSitePartsCatalog
          locale={locale}
          dict={dict}
          carSlug={carSlug}
          siteCategory={siteCategory}
        />
      </Suspense>
    </main>
  );
}
