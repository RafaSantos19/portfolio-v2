import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { localeInfo, localePath, type Locale } from "@/i18n/config";
import { parseArticle } from "./parser";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// The factory keeps filesystem access testable without importing server-only in tests.
export function createArticleRepository(root: string) {
  function getSlugs() {
    if (!existsSync(root)) return [];
    return readdirSync(root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && slugPattern.test(entry.name))
      .map((entry) => entry.name).sort();
  }
  function read(locale: Locale, slug: string) {
    if (!slugPattern.test(slug) || !getSlugs().includes(slug)) return null;
    const filename = path.join(root, slug, `${localeInfo[locale].languageTag}.md`);
    if (!existsSync(filename)) return null;
    return parseArticle(readFileSync(filename, "utf8"), slug, localePath(locale, `/writing/${slug}`), filename);
  }
  function getArticles(locale: Locale) {
    return getSlugs().flatMap((slug) => {
      const document = read(locale, slug);
      return document?.article.status === "published" ? [document.article] : [];
    }).sort((first, second) => second.publishedAt.localeCompare(first.publishedAt) || first.id.localeCompare(second.id));
  }
  function getArticle(locale: Locale, slug: string) {
    const document = read(locale, slug);
    if (!document || document.article.status !== "published") return null;
    return { ...document, article: document.article };
  }
  return { getArticles, getArticle };
}
