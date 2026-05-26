import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { SectionHeading } from "@/components/SectionHeading";

export function CompareGuideSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section
      id="compare-guide"
      aria-labelledby="compare-guide-heading"
      className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <SectionHeading
        id="compare-guide-heading"
        title={dict.home.compareGuideTitle}
        description={
          locale === "en"
            ? "Compare up to 4 parts side by side."
            : "最大4件まで横並びで性能を比較できます。"
        }
      />

      <ol className="mt-6 space-y-4">
        {dict.home.compareGuideSteps.map((step, index) => (
          <li key={step} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">
              {index + 1}
            </span>
            <p className="pt-1 text-sm leading-relaxed text-foreground">{step}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/parts"
          className="inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
        >
          {dict.home.heroCta}
        </Link>
        <Link
          href="/parts/compare"
          className="inline-flex rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-accent hover:text-accent"
        >
          {dict.home.heroCompare}
        </Link>
      </div>
    </section>
  );
}
