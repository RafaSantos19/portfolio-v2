"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { localeInfo, localePath, type Locale } from "@/i18n/config";
import styles from "./switches.module.css";

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const suffix = pathname.slice(`/${locale}`.length);

  return (
    <div className={styles.languages} role="group" aria-label={label}>
      {siteConfig.locales.map((targetLocale) => {
        const language = localeInfo[targetLocale];
        // A document navigation initializes the new language and root scripts together.
        return (
          <a key={targetLocale} className={`${styles.switch} ${styles.language}`}
            href={localePath(targetLocale, suffix)} hrefLang={language.languageTag}
            lang={language.languageTag} aria-label={language.name} title={language.name}
            aria-current={targetLocale === locale ? "true" : undefined}>
            <Image className={styles.flag} src={language.flag} alt="" width={24} height={18} unoptimized />
          </a>
        );
      })}
    </div>
  );
}
