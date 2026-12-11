import Link from "next/link";
import { siteConfig } from "@/config/site";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { LanguageSwitch } from "./language-switch";
import { ThemeSwitch } from "./theme-switch";
import { MobileNavigation, NavigationLinks } from "./navigation-links";
import { ResizableNavbar } from "@/components/ui/resizable-navbar";

export function SiteHeader({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const contactHref = siteConfig.social.email ? `mailto:${siteConfig.social.email}` : "#contact";
  return (
    <>
      <a className="site-header__skip" href="#main">{messages.ui.skipToContent}</a>
      <ResizableNavbar>
        <Link className="site-header__brand" href={localePath(locale)} aria-label={siteConfig.name}>Rafael<span>.</span></Link>
        <NavigationLinks locale={locale} label={messages.ui.mainNavigation} labels={messages.navigation} />
        <div className="site-header__actions">
          <div className="site-header__appearance">
            <ThemeSwitch compact label={messages.ui.switchTheme} darkLabel={messages.ui.darkTheme} lightLabel={messages.ui.lightTheme} />
            <LanguageSwitch locale={locale} label={messages.ui.switchLanguage} variant="menu" />
          </div>
          <a className="site-header__contact" href={contactHref}>
            {messages.ui.contact}<span aria-hidden="true">↗</span>
          </a>
        </div>
        <MobileNavigation locale={locale} label={messages.ui.mainNavigation} labels={messages.navigation}
          openLabel={messages.ui.openMenu} closeLabel={messages.ui.closeMenu}
          contact={{ href: contactHref, label: messages.ui.contact }} />
      </ResizableNavbar>
    </>
  );
}
