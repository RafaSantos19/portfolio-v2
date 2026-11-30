import type { ProjectTranslations } from "./types";
import type { ProjectArchiveEntry } from "@/features/projects/types";

// TODO: substituir os textos provisórios em inglês pelo conteúdo em espanhol.
export const translations = {
  "cms-platform": { title: "CMS Platform", description: "A place for the context, decisions and outcomes behind a content platform.", role: "Full Stack" },
  "personal-project": { title: "Personal project", description: "A space to explore a problem, build a solution and share what was learned.", role: "Full Stack" },
  "freelance-project": { title: "Freelance project", description: "The problem, constraints and delivery will be documented in this case study.", role: "Full Stack" },
  "frontend-project": { title: "Interfaces & components", description: "A preview of the space for interfaces, components and visual consistency.", role: "Frontend" },
} satisfies ProjectTranslations;

export const archive = [
  { id: "automation", title: "Automation tool", description: "Workflow automation · Node.js" },
  { id: "components", title: "Component library", description: "Design system · React" },
  { id: "dashboard", title: "Internal dashboard", description: "Admin · PostgreSQL" },
] satisfies ProjectArchiveEntry[];
