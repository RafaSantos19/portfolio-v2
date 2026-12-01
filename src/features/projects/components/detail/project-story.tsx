import type { ProjectSection } from "../../types";
import styles from "./project-detail.module.css";

export function ProjectStory({ sections, introduction }: { sections: ProjectSection[]; introduction: { title: string; text: string } }) {
  return (
    <div className={styles.story}>
      <section aria-labelledby="case-overview">
        <h2 id="case-overview">{introduction.title}</h2>
        <p>{introduction.text}</p>
      </section>
      {sections.map((section) => <section key={section.id} aria-labelledby={`case-${section.id}`}>
        <h2 id={`case-${section.id}`}>{section.title}</h2>
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {!!section.items?.length && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
      </section>)}
    </div>
  );
}
