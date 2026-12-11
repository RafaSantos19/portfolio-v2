import { PageContainer } from "@/components/layout/page-container";
import { WithIconLink } from "@/components/shadcn-space/button/with-icon";
import { siteConfig } from "@/config/site";
import { getHomeContent } from "@/content/pages/home";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { SocialLinks } from "./social-links";

export function ContactCta({ locale }: { locale: Locale }) {
  const content = getHomeContent(locale);
  const messages = getMessages(locale);
  return (
    <PageContainer className="py-[var(--section-space)]">
      <section className="grid grid-cols-[1.5fr_1fr] items-end gap-16 border-t border-foreground pt-12 max-[800px]:grid-cols-1 max-[800px]:gap-8" id="contact" aria-labelledby="contact-title">
        <h2 className="text-[length:var(--display-lg)] leading-[.99] font-semibold tracking-[-.05em] max-[800px]:max-w-[16ch]" id="contact-title">{content.contactTitle} <span className="text-muted-foreground">{content.contactTitleMuted}</span></h2>
        <div><p className="mb-8 text-xl text-muted-foreground">{content.contactDescription}</p>
          {siteConfig.social.email ? <WithIconLink href={`mailto:${siteConfig.social.email}`}>{messages.ui.contact}</WithIconLink> : <p className="mb-0 font-mono text-sm text-muted-foreground">{messages.ui.contactPending}</p>}
          <SocialLinks className="mt-6" label={messages.ui.socialNavigation} />
        </div>
      </section>
    </PageContainer>
  );
}
