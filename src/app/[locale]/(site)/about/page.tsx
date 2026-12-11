import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { MediaFrame } from "@/components/shared/media-frame";
import { PrincipleList } from "@/components/shared/principle-list";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import { getAboutContent } from "@/content/pages/about";
import { ExperienceSection } from "@/features/experience/components/experience-section";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getAboutContent(locale);
  return { title: content.eyebrow, description: content.paragraphs[0] };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getAboutContent(locale);
  const messages = getMessages(locale);
  return (
    <>
      <PageContainer>
        <header className="grid items-center gap-[clamp(2rem,6vw,4.5rem)] pt-[clamp(3rem,7vw,5.5rem)] min-[801px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="mx-auto w-[min(100%,25rem)] min-[801px]:w-full"><MediaFrame portrait label={messages.ui.portraitPending} image={siteConfig.portrait} /><p className="mt-4 font-mono text-sm text-muted-foreground">{messages.ui.location}</p></div>
          <div className="max-[800px]:-order-1"><p className="font-mono text-sm text-muted-foreground">{content.eyebrow}</p><h1 className="my-6 text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-[-.045em]">{content.title} <span className="text-muted-foreground">{content.titleMuted}</span></h1>
            {content.paragraphs.map((paragraph) => <p key={paragraph} className="mt-6 text-lg text-muted-foreground">{paragraph}</p>)}
          </div>
        </header>
      </PageContainer>
      <PageContainer className="pt-[var(--section-space)]">
        <section aria-labelledby="principles-title"><SectionHeading title={content.principlesTitle} id="principles-title" /><PrincipleList items={content.principles} /></section>
      </PageContainer>
      <ExperienceSection locale={locale} />
      <PageContainer className="pt-[var(--section-space)]">
        <section className="grid gap-8 border-t border-foreground pt-8 min-[801px]:grid-cols-[1fr_2fr] min-[801px]:gap-12" aria-labelledby="now-title">
          <h2 id="now-title" className="text-[2rem] leading-[1.1] font-semibold tracking-[-.03em]">{content.nowTitle}</h2>
          <dl>{content.now.map((item) => <div key={item.label} className="grid gap-1 pb-4 min-[481px]:grid-cols-[9rem_1fr] min-[481px]:gap-4"><dt className="font-mono text-sm text-muted-foreground">{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        </section>
      </PageContainer>
    </>
  );
}
