import Link from "next/link";
import { MediaFrame } from "@/components/shared/media-frame";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import type { Project } from "../types";

export function ProjectCard({ project, locale, featured = false, imageLoading = "lazy", home = false }: { project: Project; locale: Locale; featured?: boolean; imageLoading?: "eager" | "lazy"; home?: boolean }) {
  const messages = getMessages(locale);
  return (
    <article className="min-w-0">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-sm tracking-[.04em] text-[var(--text-accent)] uppercase">{messages.projectCategories[project.category]}</p>
          <h3 className={`mt-2 leading-[1.1] font-semibold tracking-[-.035em] ${featured ? "text-[clamp(2.25rem,4vw,3.5rem)]" : "text-[clamp(1.75rem,3vw,2.25rem)]"}`}>{project.status === "published" ? <Link className="underline-offset-[6px] decoration-1 hover:text-[var(--text-accent)]" href={project.href}>{project.title}</Link> : project.title}</h3>
        </div>
        {project.status === "published"
          ? <Link className="font-mono text-sm text-muted-foreground" href={project.href}>{messages.ui.caseStudy}</Link>
          : <span className="font-mono text-sm text-muted-foreground">{messages.ui.projectDraft}</span>}
      </div>
      {project.image && (project.status === "published"
        ? <Link className="group block outline-offset-4 [&_img]:transition-transform [&_img]:duration-500 motion-safe:hover:[&_img]:scale-[1.035] motion-safe:focus-visible:[&_img]:scale-[1.035]" href={project.href} aria-label={`${messages.ui.caseStudy}: ${project.title}`}>
            <MediaFrame className="transition-[border-color,box-shadow] duration-300 group-hover:border-foreground group-hover:shadow-[0_18px_45px_-25px_var(--text-primary)] group-focus-visible:border-foreground motion-reduce:transition-none" label={messages.ui.projectImagePending} image={project.image} loading={imageLoading} badge={project.stack.slice(0, 2).join(" · ")} />
          </Link>
        : <MediaFrame label={messages.ui.projectImagePending} image={project.image} loading={imageLoading} badge={project.stack.slice(0, 2).join(" · ")} />)}
      <div className={`mt-6 grid gap-6 ${featured ? "min-[801px]:grid-cols-[1.3fr_1fr] min-[801px]:gap-16" : ""}`}>
        <p className={featured ? "max-w-xl text-[1.375rem]" : "text-muted-foreground"}>{project.description}</p>
        <dl>
          <div className="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"><dt className="font-mono text-sm text-muted-foreground">{messages.ui.organization}</dt><dd>{project.organization}</dd></div>
          <div className="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"><dt className="font-mono text-sm text-muted-foreground">{messages.ui.role}</dt><dd>{project.role}</dd></div>
          <div className="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"><dt className="font-mono text-sm text-muted-foreground">{messages.ui.context}</dt><dd>{messages.projectCategories[project.category]}</dd></div>
          <div className="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"><dt className="font-mono text-sm text-muted-foreground">{messages.ui.stackLabel}</dt><dd>{project.stack.join(" · ")}</dd></div>
        </dl>
        {!home && project.repositoryHref && <a className="mt-4 inline-block underline underline-offset-[.2em]" href={project.repositoryHref}>{messages.ui.sourceCode}</a>}
      </div>
    </article>
  );
}
