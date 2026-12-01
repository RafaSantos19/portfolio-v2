import type { LocalizedContent } from "@/content/types";
import type { ProjectCaseContent, ProjectMedia } from "@/features/projects/types";
import type { Locale } from "@/i18n/config";
import { getProjects } from "..";
import { metadata } from "../metadata";
import type { ProjectId } from "../types";
import type { ProjectCaseTranslations } from "./types";
import { cases as pt } from "./pt-BR";
import { cases as en } from "./en-US";
import { cases as es } from "./es-ES";

const cases: LocalizedContent<ProjectCaseTranslations> = { pt, en, es };

export function getProjectSlugs() {
  return metadata.map(({ id }) => id);
}

export function getProjectDetail(locale: Locale, slug: string) {
  if (!metadata.some(({ id }) => id === slug)) return null;
  const project = getProjects(locale).find(({ id }) => id === slug);
  if (!project) return null;
  const content: ProjectCaseContent = cases[locale][slug as ProjectId];
  const cover: ProjectMedia[] = project.image
    ? [{ id: "cover", type: "image", ...project.image }]
    : [];
  return { project, ...content, media: content.media ?? cover };
}
