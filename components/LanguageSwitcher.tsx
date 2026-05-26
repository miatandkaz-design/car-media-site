"use client";

import { useTransition } from "react";
import { setLocale } from "@/lib/actions/set-locale";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";

type LanguageSwitcherProps = {
  locale: Locale;
  dict: Dictionary;
};

export function LanguageSwitcher({ locale, dict }: LanguageSwitcherProps) {
  const [pending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    startTransition(async () => {
      await setLocale(next);
    });
  }

  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-border bg-surface p-0.5"
      role="group"
      aria-label={dict.language.label}
    >
      {(["ja", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          disabled={pending}
          onClick={() => switchTo(code)}
          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
            locale === code
              ? "bg-accent text-white"
              : "text-muted hover:text-foreground"
          } disabled:opacity-60`}
        >
          {code === "ja" ? dict.language.ja : dict.language.en}
        </button>
      ))}
    </div>
  );
}
