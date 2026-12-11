import Link from "next/link";
import { localeInfo, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import type { Article } from "../types";

export function ArticleList({ articles, locale }: { articles: Article[]; locale: Locale }) {
  const messages = getMessages(locale);
  return (
    <ul className="m-0 list-none border-b border-border p-0">
      {articles.map((article) => (
        <li key={article.id}>
          <article className="grid grid-cols-[1fr_10rem] items-center gap-8 border-t border-border py-8 max-[700px]:grid-cols-1 max-[700px]:gap-4">
            <div>
              <h3 className="text-[clamp(1.5rem,2.6vw,1.875rem)] leading-[1.2] font-semibold tracking-[-.025em]">{article.status === "published" ? <Link className="decoration-[1px] underline-offset-[6px] hover:text-[var(--text-accent)]" href={article.href}>{article.title}</Link> : article.title}</h3>
              <p className="my-3 max-w-[42rem] text-muted-foreground">{article.description}</p>
              <span className="font-mono text-sm text-muted-foreground">{article.categories.map((category) => messages.articleCategories[category]).join(" · ")}</span>
            </div>
            <div className="flex flex-col gap-1 text-right font-mono text-sm text-muted-foreground max-[700px]:flex-row max-[700px]:gap-4 max-[700px]:text-left">
              {article.status === "published" ? <>
                <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(localeInfo[locale].languageTag, { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>
                <span>{article.readingMinutes} {messages.ui.minutesRead}</span>
              </> : <span>{messages.ui.preview}</span>}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
