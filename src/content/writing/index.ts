import type { Locale } from "@/i18n/config";
import type { LocalizedContent } from "@/content/types";
import type { Article } from "@/features/writing/types";
import type { ArticleTranslations } from "./types";
import { metadata } from "./metadata";
import { translations as pt } from "./pt-BR";
import { translations as en } from "./en-US";
import { translations as es } from "./es-ES";

const translations = { pt, en, es } satisfies LocalizedContent<ArticleTranslations>;

export function getArticles(locale: Locale): Article[] {
  return metadata.map((item) => ({ ...item, ...translations[locale][item.id], categories: [...item.categories], status: "draft" }));
}
