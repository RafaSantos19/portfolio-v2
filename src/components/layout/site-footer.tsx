import { SocialLinks } from "@/components/shared/social-links";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { PageContainer } from "./page-container";
import { ThemeSwitch } from "./theme-switch";
import { PaletteSwitch } from "./palette-switch";
import { LanguageSwitch } from "./language-switch";

export function SiteFooter({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  return (
    <footer className="border-t border-border">
      <PageContainer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6 font-mono text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span>{messages.ui.location}</span>
        <SocialLinks label={messages.ui.socialNavigation} />
        <div className="flex flex-wrap items-center gap-2">
          <ThemeSwitch label={messages.ui.switchTheme} darkLabel={messages.ui.darkTheme} lightLabel={messages.ui.lightTheme} />
          <PaletteSwitch label={messages.ui.switchPalette} options={messages.palettes} />
          <LanguageSwitch locale={locale} label={messages.ui.switchLanguage} />
        </div>
      </PageContainer>
    </footer>
  );
}
