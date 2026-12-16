import type { AboutContent } from "./types";

export const about = {
  "eyebrow": "Sobre",
  "title": "Do suporte à construção",
  "titleMuted": "de sistemas web.",
  "paragraphs": [
    "Sou Rafael Ferreira dos Santos, desenvolvedor Full Stack em São Paulo, com foco em backend. Minha experiência em suporte técnico e infraestrutura orienta a forma como penso operação, segurança e manutenção de sistemas.",
    "Na Secretaria Municipal de Urbanismo e Licenciamento de São Paulo, atuo no desenvolvimento de sistemas internos: relatórios e e-mails automatizados no SISAR, uma base reutilizável de CMS com Payload e Next.js, a nova intranet e uma biblioteca de componentes.",
    "Curso Desenvolvimento de Software Multiplataforma na Fatec Zona Leste, com conclusão prevista para dezembro de 2026. Nos projetos acadêmicos, explorei aplicações web colaborativas, serviços digitais e integração de software com dispositivos IoT."
  ],
  "principlesTitle": "Como eu trabalho",
  "principles": [
    {
      "title": "Entender antes de implementar",
      "description": "Mapear requisitos, regras de negócio e o trabalho das pessoas que vão usar o sistema."
    },
    {
      "title": "Organizar para manter",
      "description": "Separar responsabilidades, modelar dados e criar APIs e componentes que possam evoluir."
    },
    {
      "title": "Conectar desenvolvimento e operação",
      "description": "Aplicar a experiência com suporte, Linux e automação para pensar além da implementação."
    }
  ],
  "experienceTitle": "Minha trajetória",
  "workLabel": "Profissional",
  "educationLabel": "Acadêmica",
  "educationEmpty": "Nenhuma formação cadastrada.",
  "experience": [
    {
      "id": "smul",
      "period": "Mai 2026 — Atual",
      "organization": "Secretaria Municipal de Urbanismo e Licenciamento · PMSP",
      "role": "Estagiário em Desenvolvimento Full Stack",
      "description": "Desenvolvimento de sistemas internos com TypeScript, Node.js e NestJS. Relatórios e e-mails no SISAR; principal desenvolvedor da base de CMS com Payload e Next.js; participação na intranet e na biblioteca de componentes com React e Storybook.",
      "intro": "Atuo no desenvolvimento de sistemas internos para a Prefeitura, do levantamento de requisitos à implementação de ferramentas para servidores.",
      "logo": {
        "src": "/smulsp_logo.jpeg",
        "alt": ""
      },
      "highlights": [
        "Desenvolvimento e evolução do SISAR com Node.js e NestJS, incluindo geração de relatórios e envio automatizado de e-mails.",
        "Principal desenvolvedor da base reutilizável de CMS com Payload e Next.js, com gestão de conteúdo, usuários e permissões.",
        "Participação no levantamento de requisitos e desenvolvimento da nova intranet da SMUL.",
        "Participação na biblioteca de componentes com React e Storybook e organização de entregas com GitHub Projects."
      ]
    },
    {
      "id": "transuniao",
      "period": "Nov 2023 — Out 2025",
      "organization": "TransUnião Transportes S/A",
      "role": "Assistente de TI",
      "description": "Suporte N1/N2 presencial e remoto, manutenção de ambientes Windows e Linux, redes, certificados digitais e e-mail corporativo. Controle de ativos com OCS Inventory e projeto piloto de automação com n8n e APIs externas em Linux.",
      "intro": "Combinei suporte aos usuários e operação de ambientes de TI com a organização de ativos e o planejamento de automações.",
      "logo": {
        "src": "/trs-logo.jpg",
        "alt": ""
      },
      "highlights": [
        "Suporte técnico N1/N2 presencial e remoto em ambientes Windows e Linux, redes, certificados digitais e e-mail corporativo.",
        "Gestão e atualização do inventário de ativos de TI com OCS Inventory.",
        "Planejamento e execução de projeto piloto de automação com n8n em Linux, integrando APIs REST externas."
      ]
    }
  ],
  "education": [
    {
      "id": "fatec",
      "period": "Ago 2023 — Dez 2026",
      "organization": "Fatec Zona Leste",
      "role": "Tecnólogo em Desenvolvimento de Software Multiplataforma",
      "description": "Graduação tecnológica com projetos interdisciplinares em desenvolvimento web, aplicações multiplataforma e integração IoT.",
      "logo": {
        "src": "/fatec-zl.png",
        "alt": ""
      }
    },
    {
      "id": "etec",
      "period": "Fev 2020 — Dez 2022",
      "organization": "ETEC de Itaquaquecetuba",
      "role": "Técnico em Análise e Desenvolvimento de Sistemas",
      "description": "Formação técnica concluída em dezembro de 2022.",
      "logo": { "src": "/etec-itaqua.jpeg", "alt": "" }
    }
  ],
  "nowTitle": "Neste momento",
  "now": [
    {
      "label": "Localização",
      "value": "São Paulo, Brasil"
    },
    {
      "label": "Atuação",
      "value": "Desenvolvimento Full Stack na SMUL"
    },
    {
      "label": "Formação",
      "value": "Desenvolvimento de Software Multiplataforma · Fatec Zona Leste"
    },
    {
      "label": "Interesses",
      "value": "Backend, arquitetura de software e automação"
    },
    {
      "label": "Idiomas",
      "value": "Português · Inglês intermediário (B1)"
    }
  ]
} satisfies AboutContent;
