import Link from "next/link";
import { carSitePartPath } from "@/lib/car-sites/config";
import { t } from "@/lib/i18n/localized";
import type { Locale } from "@/lib/i18n/types";
import type { Part } from "@/lib/parts/types";

type PartNameLinkProps = {
  part: Part;
  locale: Locale;
  carSlug: string;
  className?: string;
};

export function PartNameLink({
  part,
  locale,
  carSlug,
  className = "font-medium text-foreground underline-offset-2 hover:text-accent hover:underline",
}: PartNameLinkProps) {
  return (
    <Link href={carSitePartPath(carSlug, part.slug)} className={className}>
      {t(part.name, locale)}
    </Link>
  );
}
