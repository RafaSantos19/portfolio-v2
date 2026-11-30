import type { CollectionContent } from "../types";

// TODO: substituir os textos provisórios em inglês pelo conteúdo em espanhol.
export const collections = {
  work: { eyebrow: "Work", title: "Case studies,", titleMuted: "beyond screenshots.", description: "Products and internal systems, with room for the problem, the decisions and the result." },
  writing: { eyebrow: "Writing", title: "Notes on building software,", titleMuted: "in public.", description: "Architecture, engineering and product through project problems and decisions." },
} satisfies CollectionContent;
