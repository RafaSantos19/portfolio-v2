import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { parseArticle } from "./parser";
import { createArticleRepository } from "./repository";

function markdown(fields = "status: published\npublishedAt: 2026-12-01", body = "## Texto\n\nConteúdo do artigo.") {
  return `---\ntitle: "Título"\ndescription: "Resumo"\ncategories: [engineering]\n${fields}\n---\n\n${body}`;
}

function parse(source: string) { return parseArticle(source, "example", "/pt/writing/example", "example/pt-BR.md"); }

test("parses CRLF/BOM Markdown and computes reading time from the body", () => {
  const document = parse("\uFEFF" + markdown(undefined, "palavra ".repeat(401)).replace(/\n/g, "\r\n"));
  assert.equal(document.article.status, "published");
  assert.equal(document.article.readingMinutes, 3);
  assert.equal(document.article.href, "/pt/writing/example");
  assert.ok(!document.body.includes("publishedAt:"));
});

test("rejects invalid metadata with the offending filename", () => {
  for (const source of ["No frontmatter", markdown().replace('title: "Título"', 'title: ""'), markdown().replace('[engineering]', '[unknown]'), markdown("status: other"), markdown("status: published"), markdown("status: published\npublishedAt: 2026-02-30"), markdown("status: published\npublishedAt: 2026-2-1"), markdown(undefined, "<!-- only a comment -->"), markdown().replace('title: "Título"', 'title: A\ntitle: B')]) {
    assert.throws(() => parse(source), /example\/pt-BR.md/);
  }
});

test("accepts drafts without dates or content", () => {
  assert.equal(parse(markdown("status: draft", "")).article.status, "draft");
});

test("repository exposes only published translations, orders dates and blocks path traversal", () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "portfolio-writing-"));
  try {
    for (const [slug, tag, source] of [
      ["older", "pt-BR", markdown("status: published\npublishedAt: 2026-01-01")],
      ["newer", "pt-BR", markdown()],
      ["newer", "en-US", markdown("status: draft")],
      ["draft", "pt-BR", markdown("status: draft")],
    ]) {
      mkdirSync(path.join(root, slug), { recursive: true });
      writeFileSync(path.join(root, slug, `${tag}.md`), source);
    }
    const repository = createArticleRepository(root);
    assert.deepEqual(repository.getArticles("pt").map(({ id }) => id), ["newer", "older"]);
    assert.deepEqual(repository.getArticles("en"), []);
    assert.equal(repository.getArticle("pt", "draft"), null);
    assert.equal(repository.getArticle("en", "newer"), null);
    assert.equal(repository.getArticle("es", "newer"), null);
    assert.equal(repository.getArticle("pt", "missing"), null);
    assert.equal(repository.getArticle("pt", "../newer"), null);
    assert.equal(repository.getArticle("pt", "/newer"), null);
    assert.equal(repository.getArticle("pt", "newer")?.article.href, "/pt/writing/newer");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("missing article directory gives an empty collection", () => {
  const repository = createArticleRepository(path.join(os.tmpdir(), "portfolio-writing-nonexistent"));
  assert.deepEqual(repository.getArticles("pt"), []);
});
