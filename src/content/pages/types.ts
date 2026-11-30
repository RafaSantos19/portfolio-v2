export type PageIntroContent = {
  eyebrow: string;
  title: string;
  titleMuted: string;
  description: string;
};

export type CollectionContent = Record<"work" | "writing", PageIntroContent>;
