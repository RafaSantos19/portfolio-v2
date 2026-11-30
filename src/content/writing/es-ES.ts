import type { ArticleTranslations } from "./types";

// TODO: substituir os textos provisórios em inglês pelo conteúdo em espanhol.
export const translations = {
  "reusable-cms": { title: "Building a reusable CMS architecture", description: "A planned note on boundaries, content models and decisions that let a platform evolve." },
  "business-processes": { title: "Lessons from mapping business processes", description: "A planned note on understanding how people work before proposing a technical solution." },
  "component-boundaries": { title: "Where a component begins and ends", description: "A planned note on composition, responsibility and reusable interfaces." },
  "architecture-decisions": { title: "Documenting architecture decisions", description: "A planned note on context, alternatives and the reasons behind a choice." },
  "requirements": { title: "From problems to requirements", description: "A planned note on translating needs into a scope that can be built." },
  "incremental-delivery": { title: "Ship in increments, learn from use", description: "A planned note on incremental delivery and improvements informed by feedback." },
} satisfies ArticleTranslations;
