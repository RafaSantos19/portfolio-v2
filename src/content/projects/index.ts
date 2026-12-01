import { localePath, type Locale } from "@/i18n/config";
import type { LocalizedContent } from "@/content/types";
import type { Project, ProjectArchiveEntry } from "@/features/projects/types";
import type { ProjectTranslations } from "./types";
import { metadata } from "./metadata";
import { translations as pt, archive as ptArchive } from "./pt-BR";
import { translations as en, archive as enArchive } from "./en-US";
import { translations as es, archive as esArchive } from "./es-ES";

const translations = { pt, en, es } satisfies LocalizedContent<ProjectTranslations>;

export function getProjects(locale: Locale): Project[] {
  return metadata.map(({ imageSrc, imageFit, ...item }) => {
    const text = translations[locale][item.id];
    return {
      ...item,
      title: text.title,
      description: text.description,
      role: text.role,
      stack: [...item.stack],
      status: "published",
      href: localePath(locale, `/work/${item.id}`),
      image: imageSrc ? { src: imageSrc, alt: text.imageAlt, fit: imageFit } : undefined,
    };
  });
}

const archive = { pt: ptArchive, en: enArchive, es: esArchive } satisfies LocalizedContent<ProjectArchiveEntry[]>;

export function getProjectArchive(locale: Locale) {
  return archive[locale];
}
