import { PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import type { ProjectArchiveEntry } from "../types";

export function ProjectArchive({ entries, locale }: { entries: ProjectArchiveEntry[]; locale: Locale }) {
  const messages = getMessages(locale);
  if (!entries.length) return null;
  return (
    <PageContainer className="pt-[var(--section-space)]">
      <section aria-labelledby="archive-title">
        <SectionHeading title={messages.ui.archive} id="archive-title" aside={messages.ui.archiveDescription} />
        <ul className="border-b border-border">
          {entries.map((entry) => <li key={entry.id} className="grid items-baseline gap-2 border-t border-border py-6 min-[801px]:grid-cols-[11rem_1fr_1.2fr] min-[801px]:gap-6"><span className="font-mono text-sm text-muted-foreground">{messages.ui.preview}</span><h3 className="text-lg font-semibold">{entry.title}</h3><p className="text-muted-foreground">{entry.description}</p></li>)}
        </ul>
      </section>
    </PageContainer>
  );
}
