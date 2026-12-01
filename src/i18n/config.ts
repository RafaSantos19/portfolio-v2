import { siteConfig } from "@/config/site";

export type Locale = (typeof siteConfig.locales)[number];

export function isLocale(value: string): value is Locale {
  return siteConfig.locales.some((locale) => locale === value);
}

export function localePath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

export const localeInfo = {
  pt: { languageTag: "pt-BR", name: "Português", flag: "/flags/br.svg" },
  en: { languageTag: "en-US", name: "English", flag: "/flags/us.svg" },
  es: { languageTag: "es-ES", name: "Español", flag: "/flags/es.svg" },
} satisfies Record<Locale, { languageTag: string; name: string; flag: string }>;
