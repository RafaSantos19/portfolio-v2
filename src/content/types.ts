import type { Locale } from "@/i18n/config";

export type Publication =
  | { status: "draft"; href?: never }
  | { status: "published"; href: string };

export type ContentImage = { src: string; alt: string; fit?: "cover" | "contain" };

export type LocalizedContent<T> = Record<Locale, T>;
