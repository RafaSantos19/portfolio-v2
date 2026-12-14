import type { Locale } from "@/i18n/config";
import type { Project } from "../types";
import { ProjectCard } from "./project-card";

export function ProjectGrid({ projects, locale, home = false }: { projects: Project[]; locale: Locale; home?: boolean }) {
  return (
    <div className="grid items-start gap-x-12 gap-y-24 min-[801px]:grid-cols-2 max-[800px]:gap-y-16 min-[801px]:[&>div:nth-child(3):not(.col-span-full)]:mt-16">
      {projects.map((project, index) => <div key={project.id} className={project.featured ? "col-span-full" : undefined}>
        <ProjectCard project={project} locale={locale} featured={project.featured} imageLoading={index === 0 ? "eager" : "lazy"} home={home} />
      </div>)}
    </div>
  );
}
