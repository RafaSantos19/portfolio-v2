import type { ProjectTranslations } from "./types";
import type { ProjectArchiveEntry } from "@/features/projects/types";

export const translations = {
  "cms-platform": { title: "CMS Platform", description: "Espaço reservado para o contexto, as decisões e os resultados de uma plataforma de conteúdo.", role: "Full Stack" },
  "personal-project": { title: "Projeto pessoal", description: "Um espaço para explorar um problema, desenvolver uma solução e compartilhar o aprendizado.", role: "Full Stack" },
  "freelance-project": { title: "Projeto freelance", description: "O problema, as restrições e a entrega serão apresentados neste estudo de caso.", role: "Full Stack" },
  "frontend-project": { title: "Interfaces e componentes", description: "Uma prévia do espaço dedicado a interfaces, componentes e consistência visual.", role: "Frontend" },
} satisfies ProjectTranslations;

export const archive = [
  { id: "automation", title: "Ferramenta de automação", description: "Automação de processos · Node.js" },
  { id: "components", title: "Biblioteca de componentes", description: "Design system · React" },
  { id: "dashboard", title: "Dashboard interno", description: "Administração · PostgreSQL" },
] satisfies ProjectArchiveEntry[];
