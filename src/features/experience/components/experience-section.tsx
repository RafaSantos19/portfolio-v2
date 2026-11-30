import Image from "next/image";
import { getAboutContent, type ExperienceEntry } from "@/content/pages/about";
import { PageContainer } from "@/components/layout/page-container";
import { PreviewNotice } from "@/components/shared/preview-notice";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/i18n/config";
import { ExperienceTabs } from "./experience-tabs";
import styles from "./experience.module.css";

function ExperienceList({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol className={styles.list}>
      {entries.map((entry) => <li key={entry.id}>
        <span className={styles.period}>{entry.period}</span>
        <div className={styles.organization}>
          {entry.logo && <Image className={styles.logo} src={entry.logo.src} alt={entry.logo.alt} width={64} height={64} />}
          <div><h3>{entry.organization}</h3><p>{entry.role}</p></div>
        </div>
        <p>{entry.description}</p>
      </li>)}
    </ol>
  );
}

export function ExperienceSection({ locale }: { locale: Locale }) {
  const content = getAboutContent(locale);
  return (
    <PageContainer className={styles.section}>
      <section aria-labelledby="experience-title">
        <SectionHeading title={content.experienceTitle} id="experience-title" />
        <ExperienceTabs label={content.experienceTitle} tabs={[
          { id: "work", label: content.workLabel, content: <>
            {content.experienceNote && <PreviewNotice>{content.experienceNote}</PreviewNotice>}
            <ExperienceList entries={content.experience} />
          </> },
          { id: "education", label: content.educationLabel, content: content.education.length
            ? <ExperienceList entries={content.education} />
            : <p className={styles.empty}>{content.educationEmpty}</p> },
        ]} />
      </section>
    </PageContainer>
  );
}
