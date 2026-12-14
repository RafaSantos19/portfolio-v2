import Image from "next/image";
import { getAboutContent, type ExperienceEntry } from "@/content/pages/about";
import { getHomeContent } from "@/content/pages/home";
import { PageContainer } from "@/components/layout/page-container";
import { PreviewNotice } from "@/components/shared/preview-notice";
import type { Locale } from "@/i18n/config";
import { ExperienceTabs } from "./experience-tabs";

function ExperienceList({ entries, home = false, intros }: { entries: ExperienceEntry[]; home?: boolean; intros?: Record<string, string> }) {
  return (
    <ol className="ml-2 list-none p-0">
      {entries.map((entry) => {
        const logo = entry.logo ?? (home && entry.id === "etec" ? { src: "/etec-itaqua.jpeg", alt: "" } : undefined);
        return <li key={entry.id} className="relative border-s-2 border-[var(--border-subtle)] pb-12 ps-8 before:absolute before:top-1 before:-start-[7px] before:h-3 before:w-3 before:rounded-full before:bg-[var(--text-tertiary)] before:shadow-[0_0_0_4px_var(--bg-page)] first:before:bg-[var(--action)] last:pb-4 max-[800px]:ps-6">
        <p className="mb-2 font-mono text-xs leading-[1.6] tracking-[.08em] text-muted-foreground uppercase">{entry.period}</p>
        <h3 className="mb-2 text-xl leading-[1.3] font-semibold tracking-[-.025em] [overflow-wrap:anywhere]">{entry.role}</h3>
        <div className="mb-6 flex items-center gap-3 text-muted-foreground [&_p]:leading-[1.5]">
          {logo && <Image className="h-10 w-10 shrink-0 rounded-[var(--radius-sm)] bg-white p-1 object-contain" src={logo.src} alt={logo.alt} width={40} height={40} />}
          <p>{entry.organization}</p>
        </div>
        {home && intros?.[entry.id] && <p className="mb-4 max-w-[65ch] leading-[1.7] text-muted-foreground">{intros[entry.id]}</p>}
        {entry.highlights?.length ? (
          <ul className="list-disc ps-6 text-foreground [&_li]:leading-[1.8] [&_li+li]:mt-2">
            {entry.highlights.map((highlight) => <li key={highlight} className={home ? "transition-[transform,color] duration-300 marker:text-[var(--text-tertiary)] motion-safe:hover:translate-x-1 hover:text-[var(--text-accent)] hover:marker:text-[var(--action)] motion-reduce:transition-none" : undefined}>{highlight}</li>)}
          </ul>
        ) : <p className="leading-[1.8]">{entry.description}</p>}
      </li>})}
    </ol>
  );
}

export function ExperienceSection({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const content = getAboutContent(locale);
  const intros = home ? getHomeContent(locale).experienceIntro : undefined;
  return (
    <PageContainer className="pt-[var(--section-space)]">
      <section className="grid items-start gap-8 min-[801px]:grid-cols-[minmax(0,.8fr)_minmax(0,2fr)] min-[801px]:gap-[clamp(2rem,5vw,4rem)]" aria-labelledby="experience-title">
        <h2 className="text-[length:var(--display-sm)] leading-[1.1] font-semibold tracking-[-.05em]" id="experience-title">{content.experienceTitle}</h2>
        <div className="min-w-0">
          <ExperienceTabs label={content.experienceTitle} home={home} tabs={[
            { id: "work", label: content.workLabel, content: <>
              {content.experienceNote && <PreviewNotice>{content.experienceNote}</PreviewNotice>}
              <ExperienceList entries={content.experience} home={home} intros={intros} />
            </> },
            { id: "education", label: content.educationLabel, content: content.education.length
              ? <ExperienceList entries={content.education} home={home} />
              : <p className="border-y border-border py-12 text-muted-foreground">{content.educationEmpty}</p> },
          ]} />
        </div>
      </section>
    </PageContainer>
  );
}
