import en from "./messages/en-US.json";
import pt from "./messages/pt-BR.json";
import es from "./messages/es-ES.json";
import type { Locale } from "./config";

export type Messages = typeof en;

const messages = { pt, en, es } satisfies Record<Locale, Messages>;

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
