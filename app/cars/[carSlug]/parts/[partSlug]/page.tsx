import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PartDetailActions } from "@/components/car/PartDetailActions";
import { PartThumbnail } from "@/components/parts/PartThumbnail";
import { carModels } from "@/lib/data";
import {
  carSiteBasePath,
  carSiteCategoryPath,
  getCarSite,
} from "@/lib/car-sites/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getCarModelName,
  getSiteCategoryName,
  t,
} from "@/lib/i18n/localized";
import { getLocale } from "@/lib/i18n/locale";
import { getPartBrandUrl } from "@/lib/parts/brands";
import {
  getPartForCarSite,
  getSiteCategoryForPart,
} from "@/lib/parts/search";
import {
  formatManufacturerWarranty,
  formatSpecValue,
} from "@/lib/parts/spec-display";
import { getSpecColumns } from "@/lib/parts/spec-columns";

type PageProps = {
  params: Promise<{ carSlug: string; partSlug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { carSlug, partSlug } = await params;
  const part = getPartForCarSite(carSlug, partSlug);
  const car = carModels.find((c) => c.slug === carSlug);
  const locale = await getLocale();

  if (!part || !car) return { title: "CarCustom" };

  const name = t(part.name, locale);
  const carName = getCarModelName(car, locale);

  return {
    title: `${name} - ${carName} | CarCustom`,
    description: `${part.brand} · ${name}`,
  };
}

export default async function CarPartDetailPage({ params }: PageProps) {
  const { carSlug, partSlug } = await params;
  const site = getCarSite(carSlug);
  const part = getPartForCarSite(carSlug, partSlug);
  const car = carModels.find((c) => c.slug === carSlug);

  if (!site || !part || !car) {
    notFound();
  }

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const carName = getCarModelName(car, locale);
  const siteCategory = getSiteCategoryForPart(carSlug, part);
  const specColumns = getSpecColumns(part.categorySlug);
  const brandUrl = getPartBrandUrl(part.brand);
  const hubHref = carSiteBasePath(carSlug);
  const categoryHref = siteCategory
    ? carSiteCategoryPath(carSlug, siteCategory.slug)
    : hubHref;

  return (
    <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href={hubHref} className="hover:text-foreground">
              {carName}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={categoryHref} className="hover:text-foreground">
              {siteCategory
                ? getSiteCategoryName(siteCategory, locale)
                : dict.table.category}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{t(part.name, locale)}</li>
        </ol>
      </nav>

      <header className="mb-8 border-b border-border pb-8">
        {part.imageUrl && (
          <div className="mb-6">
            <PartThumbnail
              src={part.imageUrl}
              alt={t(part.name, locale)}
              size="lg"
            />
          </div>
        )}
        <p className="text-sm font-medium text-muted">{part.brand}</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          {t(part.name, locale)}
        </h1>
        {siteCategory && (
          <p className="mt-2 text-sm text-muted">
            {getSiteCategoryName(siteCategory, locale)}
          </p>
        )}
        <div className="mt-6">
          <PartDetailActions partId={part.id} carSlug={carSlug} dict={dict} />
        </div>
      </header>

      <section className="mb-10">
        <h2 className="text-lg font-bold text-foreground">{dict.partDetail.specs}</h2>
        <dl className="mt-4 divide-y divide-border rounded-xl border border-border">
          <div className="grid gap-1 bg-surface/30 px-4 py-3 sm:grid-cols-[minmax(140px,35%)_1fr]">
            <dt className="text-sm font-medium text-muted">
              {dict.table.manufacturerWarranty}
            </dt>
            <dd className="text-sm text-foreground">
              {formatManufacturerWarranty(part, locale)}
            </dd>
          </div>
          {specColumns.map((col) => (
            <div
              key={col.key}
              className="grid gap-1 bg-surface/30 px-4 py-3 sm:grid-cols-[minmax(140px,35%)_1fr]"
            >
              <dt className="text-sm font-medium text-muted">
                {t(col.label, locale)}
              </dt>
              <dd className="text-sm text-foreground">
                {formatSpecValue(part, col, locale)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-2xl border border-border bg-surface/40 p-6">
        <h2 className="text-lg font-bold text-foreground">
          {dict.partDetail.externalLinks}
        </h2>
        <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {brandUrl && (
            <li>
              <a
                href={brandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:border-accent hover:text-accent"
              >
                {dict.partDetail.brandSite}
                <span aria-hidden className="text-muted">
                  ↗
                </span>
              </a>
            </li>
          )}
          {part.productUrl && (
            <li>
              <a
                href={part.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
              >
                {dict.partDetail.productPage}
                <span aria-hidden>↗</span>
              </a>
            </li>
          )}
        </ul>
        {!brandUrl && !part.productUrl && (
          <p className="mt-2 text-sm text-muted">{dict.partDetail.noExternalLinks}</p>
        )}
      </section>

      {part.sourceNote && (
        <p className="mt-8 text-xs text-muted">{t(part.sourceNote, locale)}</p>
      )}

      <p className="mt-4 text-xs text-muted">{dict.parts.sourceNote}</p>

      <p className="mt-8">
        <Link
          href={categoryHref}
          className="text-sm font-medium text-accent hover:underline"
        >
          ← {dict.partDetail.backToCategory}
        </Link>
      </p>
    </main>
  );
}
