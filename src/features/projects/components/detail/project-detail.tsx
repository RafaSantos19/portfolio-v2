import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import type { getProjectDetail } from "@/content/projects/details";
import { getProjectDetailLabels } from "@/content/projects/details/labels";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { ProjectMediaGallery } from "./project-media-gallery";
import { ProjectResources } from "./project-resources";
import { ProjectStory } from "./project-story";

type ProjectDetailContent = NonNullable<ReturnType<typeof getProjectDetail>>;

export function ProjectDetail({ detail, locale }: { detail: ProjectDetailContent; locale: Locale }) {
  const { project, media, links = [], sections } = detail;
  const labels = getProjectDetailLabels(locale);
  const messages = getMessages(locale);
  return (
    <PageContainer className="pt-[var(--section-space)]">
      <article>
        <header className="mb-8 max-w-[60rem] min-[801px]:mb-12">
          <Link className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-[.25em] hover:text-foreground" href={localePath(locale, "/work")}>{labels.back}</Link>
          <p className="mt-8 font-mono text-sm text-[var(--text-accent)] uppercase">{messages.projectCategories[project.category]}</p>
          <h1 className="mt-4 mb-6 text-[length:var(--display-lg)] leading-[1.05] font-semibold tracking-[-.05em] [overflow-wrap:anywhere]">{project.title}</h1>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6 [&_dt]:text-sm [&_dt]:text-muted-foreground [&_dd]:mt-2">
            <div><dt>{messages.ui.organization}</dt><dd>{project.organization}</dd></div>
            <div><dt>{labels.role}</dt><dd>{project.role}</dd></div>
            <div><dt>{labels.context}</dt><dd>{messages.projectCategories[project.category]}</dd></div>
          </dl>
        </header>
        <ProjectMediaGallery items={media} labels={labels} />
        <ProjectResources stack={project.stack} links={links} labels={labels} />
        <ProjectStory sections={sections} introduction={{ title: labels.description, text: project.description }} />
        <Link className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-[.25em] hover:text-foreground" href={localePath(locale, "/work")}>{labels.back}</Link>
      </article>
    </PageContainer>
  );
}
