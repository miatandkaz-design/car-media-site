import Link from "next/link";
import { carModels } from "@/lib/data";
import {
  carSiteBasePath,
  carSiteBrandsPath,
  carSiteCategoryPath,
  carSiteComparePath,
  getCarSite,
} from "@/lib/car-sites/config";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getCarModelName, getSiteCategoryName } from "@/lib/i18n/localized";
import { getLocale } from "@/lib/i18n/locale";

type CarSiteHeaderProps = {
  carSlug: string;
};

export async function CarSiteHeader({ carSlug }: CarSiteHeaderProps) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const site = getCarSite(carSlug);
  const car = carModels.find((c) => c.slug === carSlug);

  if (!site || !car) return null;

  const base = carSiteBasePath(carSlug);
  const carName = getCarModelName(car, locale);

  const navItems = [
    ...site.categories.map((cat) => ({
      href: carSiteCategoryPath(carSlug, cat.slug),
      label: getSiteCategoryName(cat, locale),
    })),
    {
      href: carSiteBrandsPath(carSlug),
      label: locale === "en" ? "Brands" : "メーカー一覧",
    },
    {
      href: carSiteComparePath(carSlug),
      label: dict.nav.compare,
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/" className="shrink-0 text-xs text-muted hover:text-foreground">
              {locale === "en" ? "Home" : "ホーム"}
            </Link>
            <span className="text-muted" aria-hidden>
              /
            </span>
            <Link href={base} className="group min-w-0">
              <p className="truncate text-base font-bold tracking-tight text-foreground group-hover:text-accent">
                {carName}
              </p>
              <p className="hidden text-[10px] text-muted sm:block">
                {car.manufacturer} · {dict.site.tagline}
              </p>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} dict={dict} />
          </div>
        </div>

        <nav
          aria-label={locale === "en" ? "Car site navigation" : "車種サイトナビ"}
          className="mt-3 -mb-px flex gap-1 overflow-x-auto pb-px"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
