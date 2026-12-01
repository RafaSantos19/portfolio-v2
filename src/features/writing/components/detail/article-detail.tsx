import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import type { Article } from "../../types";
import { localeInfo, localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { MarkdownContent } from "./markdown-content";
import styles from "./article-detail.module.css";

type PublishedArticle = Extract<Article, { status: "published" }>;

export function ArticleDetail({ article, body, locale }: { article: PublishedArticle; body: string; locale: Locale }) {
  const messages = getMessages(locale);
  return <PageContainer className={styles.page}>
    <article className={styles.reading}>
      <header className={styles.header}>
        <Link className={styles.back} href={localePath(locale, "/writing")}>{messages.ui.backToWriting}</Link>
        <p className={styles.categories}>{article.categories.map((category) => messages.articleCategories[category]).join(" · ")}</p>
        <h1>{article.title}</h1>
        <p className={styles.summary}>{article.description}</p>
        <p className={styles.meta}>
          <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(localeInfo[locale].languageTag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>
          <span>{article.readingMinutes} {messages.ui.minutesRead}</span>
        </p>
      </header>
      <MarkdownContent>{body}</MarkdownContent>
      <footer className={styles.footer}><Link className={styles.back} href={localePath(locale, "/writing")}>{messages.ui.backToWriting}</Link></footer>
    </article>
  </PageContainer>;
}
