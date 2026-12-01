import Link from "next/link";
import { MediaFrame } from "@/components/shared/media-frame";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import type { Project } from "../types";
import styles from "./projects.module.css";

export function ProjectCard({ project, locale, featured = false, imageLoading = "lazy" }: { project: Project; locale: Locale; featured?: boolean; imageLoading?: "eager" | "lazy" }) {
  const messages = getMessages(locale);
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <div className={styles.cardHeading}>
        <div>
          <p className={styles.category}>{messages.projectCategories[project.category]}</p>
          <h3>{project.status === "published" ? <Link href={project.href}>{project.title}</Link> : project.title}</h3>
        </div>
        {project.status === "published"
          ? <Link className={styles.status} href={project.href}>{messages.ui.caseStudy}</Link>
          : <span className={styles.status}>{messages.ui.projectDraft}</span>}
      </div>
      {project.image && <MediaFrame label={messages.ui.projectImagePending} image={project.image} loading={imageLoading} badge={project.stack.slice(0, 2).join(" · ")} />}
      <div className={styles.details}>
        <p className={styles.description}>{project.description}</p>
        <dl className={styles.metadata}>
          <div><dt>{messages.ui.organization}</dt><dd>{project.organization}</dd></div>
          <div><dt>{messages.ui.role}</dt><dd>{project.role}</dd></div>
          <div><dt>{messages.ui.context}</dt><dd>{messages.projectCategories[project.category]}</dd></div>
          <div><dt>{messages.ui.stackLabel}</dt><dd>{project.stack.join(" · ")}</dd></div>
        </dl>
        {project.repositoryHref && <a className={styles.repositoryLink} href={project.repositoryHref}>{messages.ui.sourceCode}</a>}
      </div>
    </article>
  );
}
