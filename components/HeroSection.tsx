import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type HeroSectionProps = {
  dict: Dictionary;
};

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(39,39,42,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(39,39,42,0.3)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            CarCustom
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-black leading-tight tracking-tight sm:text-5xl"
          >
            {dict.home.heroTitle}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            {dict.home.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/parts"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent/90"
            >
              {dict.productSearch.title}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
