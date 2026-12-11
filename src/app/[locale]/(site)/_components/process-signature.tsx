import { PageContainer } from "@/components/layout/page-container";
import type { HomeContent } from "@/content/pages/home/types";

export function ProcessSignature({ title, description, steps }: { title: string; description: string; steps: HomeContent["process"] }) {
  return (
    <PageContainer>
      <section className="home__processSection" aria-labelledby="process-title">
        <div><h2 id="process-title" className="home__eyebrow">{title}</h2><p className="home__processDescription">{description}</p></div>
        <ol className="home__process" tabIndex={0} aria-label={title}>
          {steps.map((step) => <li key={step.title}><span className="home__dot" aria-hidden="true" /><h3>{step.title}</h3><p>{step.detail}</p></li>)}
        </ol>
      </section>
    </PageContainer>
  );
}
