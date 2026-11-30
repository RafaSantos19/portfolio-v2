import type { Locale } from "@/i18n/config";
import type { LocalizedContent } from "@/content/types";
import type { HomeContent } from "./types";
import { home as en } from "./en-US";
import { home as pt } from "./pt-BR";
import { home as es } from "./es-ES";

const content = { pt, en, es } satisfies LocalizedContent<HomeContent>;

export function getHomeContent(locale: Locale): HomeContent {
  return content[locale];
}
