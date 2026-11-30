import type { AboutContent } from "./types";

export const about = {
  eyebrow: "Sobre", title: "Eu me importo com o produto,", titleMuted: "do problema à entrega.",
  paragraphs: [
    "Sou Rafael Santos, desenvolvedor Full Stack em São Paulo. Minha trajetória passa por suporte, infraestrutura, automação e desenvolvimento de sistemas web.",
    "Trabalho conectando requisitos, arquitetura e implementação. Entender o processo e as pessoas que vão usar um sistema faz parte de construir uma solução útil.",
  ],
  principlesTitle: "Como eu trabalho",
  principles: [
    { title: "Começar pelo problema", description: "Mapear o processo, o contexto e as restrições antes de escolher a stack." },
    { title: "Manter os sistemas legíveis", description: "Arquitetura clara, nomes que fazem sentido e responsabilidades bem definidas." },
    { title: "Entregar e refinar", description: "Construir incrementos funcionais e melhorar a partir do uso real." },
  ],
  experienceTitle: "Experiência", workLabel: "Trabalho", educationLabel: "Formação",
  educationEmpty: "Informações sobre formação serão adicionadas após revisão.",
  experienceNote: "Informações de experiência em revisão. Descrições e datas serão atualizadas.",
  experience: [
    { id: "pmsp", period: "2026 — Atual", organization: "PMSP", role: "Estagiário em Desenvolvimento Full Stack", description: "Detalhes sobre responsabilidades, projetos e contribuições em preparação." },
    { id: "transuniao", period: "2024 — 2025", organization: "TransUnião", role: "Assistente de TI", description: "Detalhes sobre a atuação em tecnologia e suporte em preparação." },
  ],
  nowTitle: "Neste momento",
  now: [
    { label: "Localização", value: "São Paulo, Brasil" },
    { label: "Construindo", value: "Portfolio V2" },
    { label: "Interesses", value: "Arquitetura de software, sistemas web e produto" },
    { label: "Disponibilidade", value: "Projetos freelance selecionados" },
  ],
} satisfies AboutContent;
