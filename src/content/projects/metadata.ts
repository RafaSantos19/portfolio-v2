import type { ProjectCategory } from "@/features/projects/types";

// Sources: references/context/projects/<slug>/*.md and the supplied CV / LinkedIn profile.
// Stacks describe the documented scope; descriptions distinguish plans from deliveries.
export const metadata = [
  { id: "leafon", category: "academic", organization: "Fatec Zona Leste", stack: ["Kotlin", "Spring Boot", "Kotlin Multiplatform", "MQTT"], featured: true, imageSrc: "/leafOn.png", imageFit: "cover" },
  { id: "smul-cms", category: "professional", organization: "Secretaria Municipal de Urbanismo e Licenciamento · PMSP", stack: ["TypeScript", "Next.js", "React", "Payload CMS", "Lexical"], featured: true, imageSrc: null, imageFit: "contain" },
  { id: "meu-imovel-regular", category: "professional", organization: "Secretaria Municipal de Urbanismo e Licenciamento · PMSP", stack: ["TypeScript", "Next.js", "Payload CMS", "PostgreSQL"], featured: true, imageSrc: null, imageFit: "contain" },
  { id: "cozinha-ai", category: "academic", organization: "Fatec Zona Leste", stack: ["Node.js", "Express", "React Native", "Firebase", "Gemini API"], featured: true, imageSrc: "/cozinha-ai.png", imageFit: "cover", repositoryHref: "https://github.com/RafaSantos19/Cozinha.AI-API" },
  { id: "roll-and-play", category: "academic", organization: "Fatec Zona Leste", stack: ["React", "Node.js", "Cloud Firestore", "Docker"], featured: false, imageSrc: "/roll&play.png", imageFit: "contain" },
  { id: "miautec", category: "academic", organization: "Fatec Zona Leste", stack: ["HTML5", "CSS3", "JavaScript"], featured: false, imageSrc: "/miautec.png", imageFit: "contain" },
  { id: "estudio-sobrancelhas", category: "academic", organization: "Fatec Zona Leste", stack: ["HTML5", "CSS3", "JavaScript", "Node.js", "MySQL"], featured: false, imageSrc: "/agendamento.png", imageFit: "contain" },
] as const satisfies readonly {
  id: string;
  category: ProjectCategory;
  organization: string;
  stack: readonly string[];
  featured: boolean;
  imageSrc: string | null;
  imageFit: "cover" | "contain";
  repositoryHref?: string;
}[];
