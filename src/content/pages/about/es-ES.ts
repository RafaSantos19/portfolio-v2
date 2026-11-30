import type { AboutContent } from "./types";

// TODO: substituir os textos provisórios em inglês pelo conteúdo em espanhol.
export const about = {
  eyebrow: "About", title: "I care about the product,", titleMuted: "from problem to delivery.",
  paragraphs: [
    "I'm Rafael Santos, a Full Stack Developer based in São Paulo. My path spans support, infrastructure, automation and web systems development.",
    "I connect requirements, architecture and implementation. Understanding the process and the people who will use a system is part of building a useful solution.",
  ],
  principlesTitle: "How I work",
  principles: [
    { title: "Start from the problem", description: "Map the process, context and constraints before choosing the stack." },
    { title: "Keep systems legible", description: "Clear architecture, meaningful names and well-defined responsibilities." },
    { title: "Ship, then refine", description: "Deliver working increments and improve with real use." },
  ],
  experienceTitle: "Experience", workLabel: "Work", educationLabel: "Education",
  educationEmpty: "Education details will be added after review.",
  experienceNote: "Experience details are under review. Descriptions and dates will be updated.",
  experience: [
    { id: "pmsp", period: "2026 — Present", organization: "PMSP", role: "Full Stack Developer Intern", description: "Responsibilities, projects and contributions are being prepared." },
    { id: "transuniao", period: "2024 — 2025", organization: "TransUnião", role: "IT Assistant", description: "Details about the technology and support role are being prepared." },
  ],
  nowTitle: "Right now",
  now: [
    { label: "Based in", value: "São Paulo, Brazil" },
    { label: "Building", value: "Portfolio V2" },
    { label: "Interests", value: "Software architecture, web systems and product" },
    { label: "Open to", value: "Selected freelance projects" },
  ],
} satisfies AboutContent;
