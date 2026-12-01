import type { ContentImage, Publication } from "@/content/types";

export const projectCategories = ["professional", "academic", "personal", "freelance"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = Publication & {
  id: string;
  category: ProjectCategory;
  organization: string;
  title: string;
  description: string;
  role: string;
  stack: string[];
  featured: boolean;
  image?: ContentImage;
  repositoryHref?: string;
};

export type ProjectArchiveEntry = { id: string; title: string; description: string };

export type ProjectMedia =
  | { id: string; type: "image"; src: string; alt: string; caption?: string; fit?: "cover" | "contain" }
  | { id: string; type: "video"; src: string; title: string; poster?: string; caption?: string; tracks?: { src: string; srcLang: string; label: string }[] };

export type ProjectSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type ProjectResource = { label: string; href: string };

export type ProjectCaseContent = {
  media?: ProjectMedia[];
  links?: ProjectResource[];
  sections: ProjectSection[];
};
