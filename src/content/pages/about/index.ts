import type { Locale } from "@/i18n/config";
import type { LocalizedContent } from "@/content/types";
import type { AboutContent } from "./types";
import { about as pt } from "./pt-BR";
import { about as en } from "./en-US";
import { about as es } from "./es-ES";

export type { AboutContent, ExperienceEntry } from "./types";

const content = { pt, en, es } satisfies LocalizedContent<AboutContent>;

export function getAboutContent(locale: Locale): AboutContent {
  return content[locale];
}
