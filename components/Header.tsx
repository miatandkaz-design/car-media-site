import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/locale";

export async function Header() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-black text-white">
            CC
          </span>
          <div>
            <p className="text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
              CarCustom
            </p>
            <p className="hidden text-[10px] font-medium uppercase tracking-widest text-muted sm:block">
              {dict.site.tagline}
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
          <Link
            href="/parts"
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            {dict.productSearch.title}
          </Link>
          <LanguageSwitcher locale={locale} dict={dict} />
        </nav>
      </div>
    </header>
  );
}
