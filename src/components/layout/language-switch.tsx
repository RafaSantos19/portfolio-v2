"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { localeInfo, localePath, type Locale } from "@/i18n/config";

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
    return <a key={targetLocale} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-transparent px-2 font-mono text-sm text-muted-foreground transition-colors hover:bg-surface-strong hover:text-foreground aria-current:border-primary aria-current:bg-accent aria-current:text-foreground group-open:justify-start group-open:gap-3 group-open:w-full group-open:rounded-[var(--radius-sm)]" href={localePath(targetLocale, suffix)}
      hrefLang={language.languageTag} lang={language.languageTag}
      aria-label={language.name} aria-current={targetLocale === locale ? "true" : undefined}>
      <span className="font-semibold">{targetLocale.toUpperCase()}</span>
      {variant === "menu" && <span className="font-sans font-normal text-muted-foreground">{language.name}</span>}
    </a>;
  });

  if (variant === "menu") {
    return <details className="group relative shrink-0" onKeyDown={(event) => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary className="flex min-h-11 min-w-14 cursor-pointer list-none items-center justify-center gap-1 rounded-full border border-transparent px-2 font-mono text-sm text-foreground transition-colors hover:border-primary hover:bg-accent group-open:border-primary group-open:bg-accent [&::-webkit-details-marker]:hidden" aria-label={`${label}: ${localeInfo[locale].name}`}>
        <span aria-hidden="true">{locale.toUpperCase()}</span><span className="text-base leading-none text-primary transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
      </summary>
      <div className="absolute top-[calc(100%+var(--space-2))] right-0 z-20 w-48 rounded-[var(--radius-md)] border border-border bg-surface p-1">{links}</div>
    </details>;
  }

  return <div className="inline-flex shrink-0 items-center gap-1" role="group" aria-label={label}>{links}</div>;
}
