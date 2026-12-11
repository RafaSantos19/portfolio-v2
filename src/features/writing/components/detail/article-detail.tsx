import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import type { Article } from "../../types";
import { localeInfo, localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { MarkdownContent } from "./markdown-content";

type PublishedArticle = Extract<Article, { status: "published" }>;

export function ArticleDetail({ article, body, locale }: { article: PublishedArticle; body: string; locale: Locale }) {
  const messages = getMessages(locale);
  return <PageContainer className="pt-[var(--section-space)]">
    <article className="mx-auto min-w-0 max-w-[48rem]">
      <header className="mb-12">
        <Link className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-[.25em]" href={localePath(locale, "/writing")}>{messages.ui.backToWriting}</Link>
        <p className="mt-8 mb-4 font-mono text-sm text-[var(--text-accent)]">{article.categories.map((category) => messages.articleCategories[category]).join(" · ")}</p>
        <h1 className="text-[length:var(--display-sm)] leading-[1.15] font-semibold tracking-[-.04em] [overflow-wrap:anywhere]">{article.title}</h1>
        <p className="mt-6 text-lg text-muted-foreground">{article.description}</p>
        <p className="mt-6 flex flex-wrap gap-4 font-mono text-sm text-muted-foreground">
          <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(localeInfo[locale].languageTag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>
          <span>{article.readingMinutes} {messages.ui.minutesRead}</span>
        </p>
      </header>
      <MarkdownContent>{body}</MarkdownContent>
      <footer className="mt-16 border-t border-border pt-6"><Link className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-[.25em]" href={localePath(locale, "/writing")}>{messages.ui.backToWriting}</Link></footer>
    </article>
  </PageContainer>;
}
