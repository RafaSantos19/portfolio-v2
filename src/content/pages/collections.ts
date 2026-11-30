import type { Locale } from "@/i18n/config";
import type { LocalizedContent } from "@/content/types";
import type { CollectionContent } from "./types";
import { collections as pt } from "./collections/pt-BR";
import { collections as en } from "./collections/en-US";
import { collections as es } from "./collections/es-ES";

const content = { pt, en, es } satisfies LocalizedContent<CollectionContent>;

export function getCollectionContent(locale: Locale, section: keyof CollectionContent) {
  return content[locale][section];
}
