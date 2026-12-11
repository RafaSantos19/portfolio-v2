import type { ProjectResource } from "../../types";
import type { ProjectDetailLabels } from "@/content/projects/details/labels";

export function ProjectResources({ stack, links, labels }: { stack: string[]; links: ProjectResource[]; labels: ProjectDetailLabels }) {
  return (
    <aside className="grid gap-8 border-y border-border py-8 min-[801px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] [&_h2]:mb-4 [&_h2]:font-mono [&_h2]:text-sm [&_h2]:font-normal [&_h2]:text-muted-foreground">
      <section aria-labelledby="project-stack">
        <h2 id="project-stack">{labels.stack}</h2>
        <ul className="flex list-none flex-wrap gap-2">{stack.map((technology) => <li key={technology} className="rounded-full border border-border px-3 py-2 text-sm">{technology}</li>)}</ul>
      </section>
      {links.length > 0 && <section aria-labelledby="project-links">
        <h2 id="project-links">{labels.links}</h2>
        <ul>{links.map((link) => <li key={link.href}><a className="inline-flex min-h-11 items-center underline-offset-[.25em]" href={link.href}>{link.label}</a></li>)}</ul>
      </section>}
    </aside>
  );
}
