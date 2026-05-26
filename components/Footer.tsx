import Link from "next/link";
import { carModels } from "@/lib/data";
import {
  carSiteBrandsPath,
  carSiteCategoryPath,
  carSiteComparePath,
  getCarSite,
} from "@/lib/car-sites/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/locale";
import { getSiteCategoryName } from "@/lib/i18n/localized";

type FooterProps = {
  carSlug?: string;
};

export async function Footer({ carSlug }: FooterProps = {}) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const currentYear = new Date().getFullYear();
  const site = carSlug ? getCarSite(carSlug) : undefined;

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-black text-white">
                CC
              </span>
              <span className="text-base font-bold">CarCustom</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {dict.site.description}
            </p>
          </div>

          {site ? (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted">
                {dict.nav.categories}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {site.categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={carSiteCategoryPath(carSlug!, c.slug)}
                      className="text-sm text-muted hover:text-foreground"
                    >
                      {getSiteCategoryName(c, locale)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={carSiteBrandsPath(carSlug!)}
                    className="text-sm text-muted hover:text-foreground"
                  >
                    {locale === "en" ? "Brands" : "メーカー一覧"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={carSiteComparePath(carSlug!)}
                    className="text-sm text-muted hover:text-foreground"
                  >
                    {dict.nav.compare}
                  </Link>
                </li>
              </ul>
            </div>
          ) : (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted">
                {dict.nav.cars}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {carModels
                  .filter((c) => c.siteEnabled)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/cars/${c.slug}`}
                        className="text-sm text-muted hover:text-foreground"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted">
              {locale === "en" ? "Links" : "リンク"}
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-muted hover:text-foreground">
                  {locale === "en" ? "Home" : "ホーム"}
                </Link>
              </li>
              {!site && (
                <li>
                  <Link href="/#feedback" className="text-sm text-muted hover:text-foreground">
                    {dict.feedback.title}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted">
            &copy; {currentYear} CarCustom. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
