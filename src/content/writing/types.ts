import type { metadata } from "./metadata";

export type ArticleId = (typeof metadata)[number]["id"];
export type ArticleTranslations = Record<ArticleId, { title: string; description: string }>;
