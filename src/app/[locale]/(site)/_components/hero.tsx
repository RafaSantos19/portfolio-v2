import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/shared/media-frame";
import { SocialLinks } from "@/components/shared/social-links";
import type { HomeContent } from "@/content/pages/home/types";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { siteConfig } from "@/config/site";
import { PortraitMotion } from "./portrait-motion";

export function Hero({ content, locale }: { content: HomeContent; locale: Locale }) {
  const messages = getMessages(locale);
  const coordinates = `23°30'13" S, 46°23'11" W · São Paulo`;
  return (
    <PageContainer>
      <section className="home__hero" aria-labelledby="hero-title">
        <div>
          <p className="home__eyebrow">{content.introduction}</p>
          <h1 id="hero-title">
            <span className="home__titleLine"><span className="home__titleLineInner">{content.headline}</span></span>{" "}
            <span className="home__titleLine"><span className="home__titleLineInner">
              <span className="home__headlineMuted">{content.headlineMuted}</span>{" "}
              <span className="home__headlineEmphasis">{content.headlineAccent}</span><span className="home__headlinePunctuation">{content.headlinePunctuation}</span>
            </span></span>
          </h1>
          <p className="home__summary">{content.summary}</p>
          <div className="home__heroActions">
            <ButtonLink className="home__heroButton home__primaryButton" href={localePath(locale, "/work")}>
              <span>{messages.ui.seeWork}</span>
              <svg className="home__arrowIcon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </ButtonLink>
            {siteConfig.resume && <ButtonLink className="home__heroButton home__resumeButton" variant="outline" href={siteConfig.resume}>
              <span>{messages.ui.resume}</span>
              <svg className="home__downloadIcon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
            </ButtonLink>}
          </div>
          <div className="home__heroMeta">
            <SocialLinks label={messages.ui.socialNavigation} />
            <p className="home__availability"><span aria-hidden="true" />{messages.ui.available}</p>
            <p className="home__location">{messages.ui.location}</p>
          </div>
        </div>
        <PortraitMotion caption={coordinates}>
          <MediaFrame portrait label={messages.ui.portraitPending} image={siteConfig.portrait} badge="</> full stack" loading="eager" className="home__portraitMedia" />
        </PortraitMotion>
      </section>
    </PageContainer>
  );
}
