import { parse as parseYaml } from "yaml";
import { articleCategories, type Article, type ArticleCategory } from "@/features/writing/types";

export type ArticleDocument = { article: Article; body: string };

export function parseArticle(source: string, id: string, href: string, filename: string): ArticleDocument {
  function fail(message: string): never { throw new Error(`${filename}: ${message}`); }
  const match = source.replace(/^\uFEFF/, "").match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!match) fail("Expected YAML frontmatter between --- delimiters.");
  let value: unknown;
  try { value = parseYaml(match[1]); } catch (error) { fail(`Invalid YAML: ${String(error)}`); }
  if (!value || typeof value !== "object" || Array.isArray(value)) fail("Frontmatter must be an object.");
  const data = value as Record<string, unknown>;
  function text(key: string) {
    const field = data[key];
    if (typeof field !== "string" || !field.trim()) fail(`${key} must be a nonempty string.`);
    return field.trim();
  }
  const title = text("title");
  const description = text("description");
  if (!Array.isArray(data.categories) || !data.categories.length || !data.categories.every((category) => articleCategories.includes(category as ArticleCategory))) {
    fail(`categories must contain values from: ${articleCategories.join(", ")}.`);
  }
  const categories = [...new Set(data.categories as ArticleCategory[])];
  const body = match[2].trim();
  const base = { id, title, description, categories };
  if (data.status === "draft") return { article: { ...base, status: "draft" }, body };
  if (data.status !== "published") fail('status must be "draft" or "published".');
  const publishedAt = text("publishedAt");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt) || !Number.isFinite(Date.parse(publishedAt)) || new Date(publishedAt).toISOString().slice(0, 10) !== publishedAt) {
    fail("publishedAt must be a valid date in YYYY-MM-DD format.");
  }
  if (!body.replace(/<!--[\s\S]*?-->/g, "").trim()) fail("Published articles must have content.");
  const words = body.replace(/<!--[\s\S]*?-->/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return { article: { ...base, status: "published", href, publishedAt, readingMinutes: Math.max(1, Math.ceil(words / 200)) }, body };
}
