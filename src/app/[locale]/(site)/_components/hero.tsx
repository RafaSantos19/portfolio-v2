import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/shared/media-frame";
import { SocialLinks } from "@/components/shared/social-links";
import type { HomeContent } from "@/content/pages/home/types";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { siteConfig } from "@/config/site";
import { PortraitMotion } from "./portrait-motion";
import styles from "./home-sections.module.css";

export function Hero({ content, locale }: { content: HomeContent; locale: Locale }) {
  const messages = getMessages(locale);
  const coordinates = `23°30'13" S, 46°23'11" W · São Paulo`;
  return (
    <PageContainer>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div>
          <p className={styles.eyebrow}>{content.introduction}</p>
          <h1 id="hero-title">
            <span className={styles.titleLine}><span className={styles.titleLineInner}>{content.headline}</span></span>{" "}
            <span className={styles.titleLine}><span className={styles.titleLineInner}>
              <span className={styles.headlineMuted}>{content.headlineMuted}</span>{" "}
              <span className={styles.headlineEmphasis}>{content.headlineAccent}</span><span className={styles.headlinePunctuation}>{content.headlinePunctuation}</span>
            </span></span>
          </h1>
          <p className={styles.summary}>{content.summary}</p>
          <div className={styles.heroActions}>
            <ButtonLink className={`${styles.heroButton} ${styles.primaryButton}`} href={localePath(locale, "/work")}>
              <span>{messages.ui.seeWork}</span>
              <svg className={styles.arrowIcon} aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </ButtonLink>
            {siteConfig.resume && <ButtonLink className={`${styles.heroButton} ${styles.resumeButton}`} variant="outline" href={siteConfig.resume}>
              <span>{messages.ui.resume}</span>
              <svg className={styles.downloadIcon} aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
            </ButtonLink>}
          </div>
          <div className={styles.heroMeta}>
            <SocialLinks label={messages.ui.socialNavigation} />
            <p className={styles.availability}><span aria-hidden="true" />{messages.ui.available}</p>
            <p className={styles.location}>{messages.ui.location}</p>
          </div>
        </div>
        <PortraitMotion caption={coordinates}>
          <MediaFrame portrait label={messages.ui.portraitPending} image={siteConfig.portrait} badge="</> full stack" loading="eager" className={styles.portraitMedia} />
        </PortraitMotion>
      </section>
    </PageContainer>
  );
}
