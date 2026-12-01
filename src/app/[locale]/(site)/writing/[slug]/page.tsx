import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { notFound } from "next/navigation";
import { getArticle, getArticles } from "@/content/writing";
import { ArticleDetail } from "@/features/writing/components/detail/article-detail";
import { isLocale } from "@/i18n/config";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    getArticles(locale).map(({ id }) => ({ locale, slug: id })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const document = getArticle(locale, slug);
  if (!document) notFound();
  return { title: document.article.title, description: document.article.description };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const document = getArticle(locale, slug);
  if (!document) notFound();
  return <ArticleDetail {...document} locale={locale} />;
}
