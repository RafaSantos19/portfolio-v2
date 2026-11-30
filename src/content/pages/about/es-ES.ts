import type { AboutContent } from "./types";

export const about = {
  "eyebrow": "Sobre mí",
  "title": "Del soporte técnico",
  "titleMuted": "al desarrollo de sistemas web.",
  "paragraphs": [
    "Soy Rafael Ferreira dos Santos, desarrollador Full Stack en São Paulo, con enfoque en backend. Mi experiencia en soporte técnico e infraestructura orienta cómo abordo la operación, la seguridad y el mantenimiento de sistemas.",
    "En la Secretaría Municipal de Urbanismo y Licencias de São Paulo, desarrollo sistemas internos: informes y correos automatizados en SISAR, una base reutilizable de CMS con Payload y Next.js, la nueva intranet y una biblioteca de componentes.",
    "Estudio Desarrollo de Software Multiplataforma en Fatec Zona Leste, con finalización prevista para diciembre de 2026. En los proyectos académicos he explorado aplicaciones web colaborativas, servicios digitales e integración de software con dispositivos IoT."
  ],
  "principlesTitle": "Cómo trabajo",
  "principles": [
    {
      "title": "Entender antes de implementar",
      "description": "Analizar requisitos, reglas de negocio y el trabajo de las personas que usarán el sistema."
    },
    {
      "title": "Organizar para mantener",
      "description": "Separar responsabilidades, modelar datos y crear APIs y componentes que puedan evolucionar."
    },
    {
      "title": "Conectar desarrollo y operación",
      "description": "Aplicar la experiencia en soporte, Linux y automatización para pensar más allá de la implementación."
    }
  ],
  "experienceTitle": "Mi trayectoria",
  "workLabel": "Trabajo",
  "educationLabel": "Formación",
  "educationEmpty": "No hay formación registrada.",
  "experience": [
    {
      "id": "smul",
      "period": "May 2026 — Actualidad",
      "organization": "Secretaría Municipal de Urbanismo y Licencias · São Paulo",
      "role": "Becario de Desarrollo Full Stack",
      "description": "Desarrollo de sistemas internos con TypeScript, Node.js y NestJS. Informes y correos en SISAR; desarrollador principal de la base de CMS con Payload y Next.js; participación en la intranet y en la biblioteca de componentes con React y Storybook.",
      "logo": {
        "src": "/smulsp_logo.jpeg",
        "alt": ""
      }
    },
    {
      "id": "transuniao",
      "period": "Nov 2023 — Oct 2025",
      "organization": "TransUnião Transportes S/A",
      "role": "Asistente de TI",
      "description": "Soporte N1/N2 presencial y remoto, entornos Windows y Linux, redes, certificados digitales y correo corporativo. Inventario con OCS Inventory y proyecto piloto de automatización con n8n y APIs externas en Linux.",
      "logo": {
        "src": "/trs-logo.jpg",
        "alt": ""
      }
    }
  ],
  "education": [
    {
      "id": "fatec",
      "period": "Ago 2023 — Dic 2026 (previsto)",
      "organization": "Fatec Zona Leste",
      "role": "Título de Tecnólogo en Desarrollo de Software Multiplataforma",
      "description": "Formación superior tecnológica con proyectos interdisciplinares de desarrollo web, aplicaciones multiplataforma e integración IoT.",
      "logo": {
        "src": "/fatec-zl.png",
        "alt": ""
      }
    },
    {
      "id": "etec",
      "period": "Feb 2020 — Dic 2022",
      "organization": "ETEC de Itaquaquecetuba",
      "role": "Técnico en Análisis y Desarrollo de Sistemas",
      "description": "Formación técnica finalizada en diciembre de 2022."
    }
  ],
  "nowTitle": "Actualmente",
  "now": [
    {
      "label": "Ubicación",
      "value": "São Paulo, Brasil"
    },
    {
      "label": "Trabajo",
      "value": "Desarrollo Full Stack en SMUL"
    },
    {
      "label": "Formación",
      "value": "Desarrollo de Software Multiplataforma · Fatec Zona Leste"
    },
    {
      "label": "Intereses",
      "value": "Backend, arquitectura de software y automatización"
    },
    {
      "label": "Idiomas",
      "value": "Portugués · Inglés intermedio (B1)"
    }
  ]
} satisfies AboutContent;
