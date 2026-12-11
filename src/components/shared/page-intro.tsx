import { PageContainer } from "@/components/layout/page-container";
import type { PageIntroContent } from "@/content/pages/types";

export function PageIntro({ eyebrow, title, titleMuted, description }: PageIntroContent) {
  return (
    <PageContainer className="pt-[clamp(3rem,7vw,5.5rem)]">
      <header>
        <p className="font-mono text-sm tracking-[.06em] text-muted-foreground uppercase">{eyebrow}</p>
        <h1 className="my-6 max-w-[18ch] text-[length:var(--display-lg)] leading-[1.03] font-semibold tracking-[-.05em]">{title} <span className="text-muted-foreground">{titleMuted}</span></h1>
        <p className="max-w-[42rem] text-[clamp(1.125rem,2vw,1.375rem)] text-muted-foreground">{description}</p>
      </header>
    </PageContainer>
  );
}
