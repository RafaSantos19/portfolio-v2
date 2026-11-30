import type { ProjectCategory } from "@/features/projects/types";

// Sources: references/context/projects/*.md and the supplied CV / LinkedIn profile.
// Stacks describe the documented scope; descriptions distinguish plans from deliveries.
export const metadata = [
  { id: "leafon", category: "academic", stack: ["Kotlin", "Spring Boot", "Kotlin Multiplatform", "MQTT"], featured: true, imageSrc: "/leafOn.png", imageFit: "cover" },
  { id: "smul-cms", category: "professional", stack: ["TypeScript", "Next.js", "Payload CMS"], featured: true, imageSrc: null, imageFit: "contain" },
  { id: "cozinha-ai", category: "academic", stack: ["Node.js", "Express", "React Native", "Firebase", "Gemini API"], featured: true, imageSrc: "/cozinha-ai.png", imageFit: "cover", repositoryHref: "https://github.com/RafaSantos19/Cozinha.AI-API" },
  { id: "roll-and-play", category: "academic", stack: ["React", "Node.js", "Cloud Firestore", "Docker"], featured: false, imageSrc: "/roll&play.png", imageFit: "contain" },
  { id: "miautec", category: "academic", stack: ["HTML5", "CSS3", "JavaScript"], featured: false, imageSrc: "/miautec.png", imageFit: "contain" },
  { id: "estudio-sobrancelhas", category: "academic", stack: ["HTML5", "CSS3", "JavaScript", "Node.js", "MySQL"], featured: false, imageSrc: "/agendamento.png", imageFit: "contain" },
] as const satisfies readonly {
  id: string;
  category: ProjectCategory;
  stack: readonly string[];
  featured: boolean;
  imageSrc: string | null;
  imageFit: "cover" | "contain";
  repositoryHref?: string;
}[];
