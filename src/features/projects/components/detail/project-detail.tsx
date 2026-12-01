import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import type { getProjectDetail } from "@/content/projects/details";
import { getProjectDetailLabels } from "@/content/projects/details/labels";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { ProjectMediaGallery } from "./project-media-gallery";
import { ProjectResources } from "./project-resources";
import { ProjectStory } from "./project-story";
import styles from "./project-detail.module.css";

type ProjectDetailContent = NonNullable<ReturnType<typeof getProjectDetail>>;

export function ProjectDetail({ detail, locale }: { detail: ProjectDetailContent; locale: Locale }) {
  const { project, media, links = [], sections } = detail;
  const labels = getProjectDetailLabels(locale);
  const messages = getMessages(locale);
  return (
    <PageContainer className={styles.page}>
      <article>
        <header className={styles.header}>
          <Link className={styles.back} href={localePath(locale, "/work")}>{labels.back}</Link>
          <p className={styles.category}>{messages.projectCategories[project.category]}</p>
          <h1>{project.title}</h1>
          <dl className={styles.facts}>
            <div><dt>{messages.ui.organization}</dt><dd>{project.organization}</dd></div>
            <div><dt>{labels.role}</dt><dd>{project.role}</dd></div>
            <div><dt>{labels.context}</dt><dd>{messages.projectCategories[project.category]}</dd></div>
          </dl>
        </header>
        <ProjectMediaGallery items={media} labels={labels} />
        <ProjectResources stack={project.stack} links={links} labels={labels} />
        <ProjectStory sections={sections} introduction={{ title: labels.description, text: project.description }} />
        <Link className={styles.back} href={localePath(locale, "/work")}>{labels.back}</Link>
      </article>
    </PageContainer>
  );
}
