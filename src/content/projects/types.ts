import type { metadata } from "./metadata";

export type ProjectId = (typeof metadata)[number]["id"];
export type ProjectTranslations = Record<ProjectId, { title: string; description: string; role: string; imageAlt: string }>;
