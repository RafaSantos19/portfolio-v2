import Image from "next/image";
import { getAboutContent, type ExperienceEntry } from "@/content/pages/about";
import { PageContainer } from "@/components/layout/page-container";
import { PreviewNotice } from "@/components/shared/preview-notice";
import type { Locale } from "@/i18n/config";
import { ExperienceTabs } from "./experience-tabs";
import styles from "./experience.module.css";

function ExperienceList({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry) => <li key={entry.id} className={styles.entry}>
        <p className={styles.period}>{entry.period}</p>
        <h3 className={styles.role}>{entry.role}</h3>
        <div className={styles.organization}>
          {entry.logo && <Image className={styles.logo} src={entry.logo.src} alt={entry.logo.alt} width={40} height={40} />}
          <p>{entry.organization}</p>
        </div>
        {entry.highlights?.length ? (
          <ul className={styles.highlights}>
            {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        ) : <p className={styles.description}>{entry.description}</p>}
      </li>)}
    </ol>
  );
}

export function ExperienceSection({ locale }: { locale: Locale }) {
  const content = getAboutContent(locale);
  return (
    <PageContainer className={styles.section}>
      <section className={styles.layout} aria-labelledby="experience-title">
        <h2 className={styles.title} id="experience-title">{content.experienceTitle}</h2>
        <div className={styles.content}>
          <ExperienceTabs label={content.experienceTitle} tabs={[
            { id: "work", label: content.workLabel, content: <>
              {content.experienceNote && <PreviewNotice>{content.experienceNote}</PreviewNotice>}
              <ExperienceList entries={content.experience} />
            </> },
            { id: "education", label: content.educationLabel, content: content.education.length
              ? <ExperienceList entries={content.education} />
              : <p className={styles.empty}>{content.educationEmpty}</p> },
          ]} />
        </div>
      </section>
    </PageContainer>
  );
}
