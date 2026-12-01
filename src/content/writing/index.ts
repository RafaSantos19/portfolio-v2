import "server-only";
import path from "node:path";
import { createArticleRepository } from "./repository";

const repository = createArticleRepository(path.join(process.cwd(), "src/content/writing/articles"));

export const getArticles = repository.getArticles;
export const getArticle = repository.getArticle;
