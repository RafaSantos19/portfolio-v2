import type { ProjectSection } from "../../types";

export function ProjectStory({ sections, introduction }: { sections: ProjectSection[]; introduction: { title: string; text: string } }) {
  return (
    <div className="mx-auto my-12 max-w-[52rem] min-[801px]:my-16">
      <section aria-labelledby="case-overview">
        <h2 id="case-overview" className="mb-6 text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-.025em]">{introduction.title}</h2>
        <p className="leading-[1.85] text-muted-foreground">{introduction.text}</p>
      </section>
      {sections.map((section) => <section className="mt-12" key={section.id} aria-labelledby={`case-${section.id}`}>
        <h2 id={`case-${section.id}`} className="mb-6 text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-.025em]">{section.title}</h2>
        {section.paragraphs?.map((paragraph, index) => <p className={`${index ? "mt-3 " : ""}leading-[1.85] text-muted-foreground`} key={paragraph}>{paragraph}</p>)}
        {!!section.items?.length && <ul className="list-disc ps-6">{section.items.map((item, index) => <li className={`${index ? "mt-3 " : ""}leading-[1.85] text-muted-foreground`} key={item}>{item}</li>)}</ul>}
      </section>)}
    </div>
  );
}
