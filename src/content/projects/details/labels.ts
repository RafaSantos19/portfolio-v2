import type { LocalizedContent } from "@/content/types";
import type { Locale } from "@/i18n/config";

export type ProjectDetailLabels = {
  back: string; media: string; previous: string; next: string; slide: string;
  stack: string; links: string; description: string; role: string; context: string;
};

const labels = {
  pt: { back: "Todos os projetos", media: "Mídia do projeto", previous: "Mídia anterior", next: "Próxima mídia", slide: "Ir para a mídia", stack: "Stack", links: "Links e recursos", description: "Sobre o projeto", role: "Minha participação", context: "Contexto" },
  en: { back: "All projects", media: "Project media", previous: "Previous media", next: "Next media", slide: "Go to media", stack: "Stack", links: "Links and resources", description: "About the project", role: "My contribution", context: "Context" },
  es: { back: "Todos los proyectos", media: "Medios del proyecto", previous: "Medio anterior", next: "Siguiente medio", slide: "Ir al medio", stack: "Stack", links: "Enlaces y recursos", description: "Sobre el proyecto", role: "Mi participación", context: "Contexto" },
} satisfies LocalizedContent<ProjectDetailLabels>;

export function getProjectDetailLabels(locale: Locale): ProjectDetailLabels {
  return labels[locale];
}
