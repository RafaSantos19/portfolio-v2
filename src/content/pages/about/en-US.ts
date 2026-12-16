import type { AboutContent } from "./types";

export const about = {
  "eyebrow": "About",
  "title": "From technical support",
  "titleMuted": "to building web systems.",
  "paragraphs": [
    "I'm Rafael Ferreira dos Santos, a Full Stack Developer based in São Paulo with a backend focus. My experience in technical support and infrastructure shapes how I approach operations, security and system maintenance.",
    "At São Paulo's Municipal Department of Urban Planning and Licensing, I develop internal systems: automated reports and emails in SISAR, a reusable CMS foundation with Payload and Next.js, the new intranet and a component library.",
    "I study Multiplatform Software Development at Fatec Zona Leste, with graduation expected in December 2026. Through academic projects, I have explored collaborative web applications, digital services and software integration with IoT devices."
  ],
  "principlesTitle": "How I work",
  "principles": [
    {
      "title": "Understand before implementing",
      "description": "Map requirements, business rules and the work of the people who will use the system."
    },
    {
      "title": "Structure for maintenance",
      "description": "Separate responsibilities, model data and create APIs and components that can evolve."
    },
    {
      "title": "Connect development and operations",
      "description": "Apply experience in support, Linux and automation to think beyond implementation."
    }
  ],
  "experienceTitle": "My background",
  "workLabel": "Work",
  "educationLabel": "Education",
  "educationEmpty": "No education entries yet.",
  "experience": [
    {
      "id": "smul",
      "period": "May 2026 — Present",
      "organization": "Municipal Department of Urban Planning and Licensing · São Paulo",
      "role": "Full Stack Developer Intern",
      "description": "Internal systems development with TypeScript, Node.js and NestJS. Reports and emails in SISAR; lead developer of the CMS foundation with Payload and Next.js; contributions to the intranet and the React and Storybook component library.",
      "intro": "I build internal systems for the city government, from requirements gathering to implementing tools for staff.",
      "logo": {
        "src": "/smulsp_logo.jpeg",
        "alt": ""
      },
      "highlights": [
        "Development and evolution of SISAR with Node.js and NestJS, including report generation and automated email delivery.",
        "Lead developer of the reusable CMS foundation with Payload and Next.js, covering content, user and permission management.",
        "Contributions to requirements gathering and development of the new SMUL intranet.",
        "Contributions to the React and Storybook component library and delivery planning with GitHub Projects."
      ]
    },
    {
      "id": "transuniao",
      "period": "Nov 2023 — Oct 2025",
      "organization": "TransUnião Transportes S/A",
      "role": "IT Assistant",
      "description": "On-site and remote L1/L2 support, Windows and Linux environments, networks, digital certificates and corporate email. Asset inventory with OCS Inventory and a pilot automation project with n8n and external APIs on Linux.",
      "intro": "I combined user support and IT operations with asset management and planning automation work.",
      "logo": {
        "src": "/trs-logo.jpg",
        "alt": ""
      },
      "highlights": [
        "On-site and remote L1/L2 support for Windows and Linux environments, networks, digital certificates and corporate email.",
        "IT asset inventory management and updates with OCS Inventory.",
        "Planning and execution of a pilot automation project with n8n on Linux, integrating external REST APIs."
      ]
    }
  ],
  "education": [
    {
      "id": "fatec",
      "period": "Aug 2023 — Dec 2026",
      "organization": "Fatec Zona Leste",
      "role": "Technology Degree in Multiplatform Software Development",
      "description": "Undergraduate technology program with interdisciplinary projects in web development, multiplatform applications and IoT integration.",
      "logo": {
        "src": "/fatec-zl.png",
        "alt": ""
      }
    },
    {
      "id": "etec",
      "period": "Feb 2020 — Dec 2022",
      "organization": "ETEC de Itaquaquecetuba",
      "role": "Technical Diploma in Systems Analysis and Development",
      "description": "Technical program completed in December 2022.",
      "logo": { "src": "/etec-itaqua.jpeg", "alt": "" }
    }
  ],
  "nowTitle": "Right now",
  "now": [
    {
      "label": "Based in",
      "value": "São Paulo, Brazil"
    },
    {
      "label": "Working on",
      "value": "Full Stack development at SMUL"
    },
    {
      "label": "Studying",
      "value": "Multiplatform Software Development · Fatec Zona Leste"
    },
    {
      "label": "Interests",
      "value": "Backend, software architecture and automation"
    },
    {
      "label": "Languages",
      "value": "Portuguese · Intermediate English (B1)"
    }
  ]
} satisfies AboutContent;
