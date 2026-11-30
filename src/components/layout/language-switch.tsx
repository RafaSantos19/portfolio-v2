"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { localeInfo, localePath, type Locale } from "@/i18n/config";
import styles from "./switches.module.css";

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const locales = siteConfig.locales;
  const nextLocale = locales[(locales.indexOf(locale) + 1) % locales.length];
  const suffix = pathname.slice(`/${locale}`.length);

  // A document navigation initializes the new language and root scripts together.
  return <a className={styles.switch} href={localePath(nextLocale, suffix)} hrefLang={localeInfo[nextLocale].languageTag} lang={localeInfo[nextLocale].languageTag} aria-label={label}>{nextLocale.toUpperCase()}</a>;
}
