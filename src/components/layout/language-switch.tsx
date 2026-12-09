"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { localeInfo, localePath, type Locale } from "@/i18n/config";
import styles from "./switches.module.css";

export function LanguageSwitch({ locale, label, variant = "links" }: {
  locale: Locale;
  label: string;
  variant?: "links" | "menu";
}) {
  const pathname = usePathname();
  const suffix = pathname.slice(`/${locale}`.length);

  const links = siteConfig.locales.map((targetLocale) => {
    const language = localeInfo[targetLocale];
    // Document navigation initializes the new language and root scripts together.
    return <a key={targetLocale} className={styles.language} href={localePath(targetLocale, suffix)}
      hrefLang={language.languageTag} lang={language.languageTag}
      aria-label={language.name} aria-current={targetLocale === locale ? "true" : undefined}>
      <span className={styles.languageCode}>{targetLocale.toUpperCase()}</span>
      {variant === "menu" && <span className={styles.languageName}>{language.name}</span>}
    </a>;
  });

  if (variant === "menu") {
    return <details className={styles.languageMenu} onKeyDown={(event) => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary className={styles.languageTrigger} aria-label={`${label}: ${localeInfo[locale].name}`}>
        <span aria-hidden="true">{locale.toUpperCase()}</span><span className={styles.menuChevron} aria-hidden="true">⌄</span>
      </summary>
      <div className={styles.languageOptions}>{links}</div>
    </details>;
  }

  return <div className={styles.languages} role="group" aria-label={label}>{links}</div>;
}
