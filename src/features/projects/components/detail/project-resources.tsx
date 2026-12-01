import type { ProjectResource } from "../../types";
import type { ProjectDetailLabels } from "@/content/projects/details/labels";
import styles from "./project-detail.module.css";

export function ProjectResources({ stack, links, labels }: { stack: string[]; links: ProjectResource[]; labels: ProjectDetailLabels }) {
  return (
    <aside className={styles.resources}>
      <section aria-labelledby="project-stack">
        <h2 id="project-stack">{labels.stack}</h2>
        <ul className={styles.stack}>{stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
      </section>
      {links.length > 0 && <section aria-labelledby="project-links">
        <h2 id="project-links">{labels.links}</h2>
        <ul className={styles.links}>{links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
      </section>}
    </aside>
  );
}
