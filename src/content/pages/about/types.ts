import type { ContentImage } from "@/content/types";

export type ExperienceEntry = {
  id: string;
  period: string;
  organization: string;
  role: string;
  description: string;
  intro?: string;
  highlights?: string[];
  logo?: ContentImage;
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  titleMuted: string;
  paragraphs: string[];
  principlesTitle: string;
  principles: { title: string; description: string }[];
  experienceTitle: string;
  workLabel: string;
  educationLabel: string;
  educationEmpty: string;
  experienceNote?: string;
  experience: ExperienceEntry[];
  education: ExperienceEntry[];
  nowTitle: string;
  now: { label: string; value: string }[];
};
