export type Locale = "ja" | "en";

export const locales: Locale[] = ["ja", "en"];

export const defaultLocale: Locale = "ja";

export function isLocale(value: string): value is Locale {
  return value === "ja" || value === "en";
}
