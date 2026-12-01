import type { ProjectCaseTranslations } from "./types";

export const cases = {
  "leafon": {
    "sections": [
      {
        "id": "section-1",
        "title": "Context and problem",
        "paragraphs": [
          "Tracking growing conditions and watering manually can be difficult for urban gardens and home growers. Leaf.ON connects sensors, a REST API and Web, Android and Desktop applications. A 2026 project developed by two students at Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Architecture and scope",
        "items": [
          "Kotlin and Spring Boot backend with Controller, Service and Repository layers.",
          "Asynchronous telemetry and irrigation commands over MQTT.",
          "Reading history, JWT authentication and manual and automatic irrigation.",
          "Kotlin Multiplatform for application integration."
        ]
      },
      {
        "id": "section-3",
        "title": "Contribution and outcome",
        "paragraphs": [
          "I was part of the two-student team. The documentation reports an integrated system delivered in a controlled environment, including a working IoT device and manual and automatic irrigation. It does not attribute individual implementations or provide quantitative results."
        ]
      }
    ]
  },
  "smul-cms": {
    "sections": [
      {
        "id": "context",
        "title": "Editorial autonomy with consistency",
        "paragraphs": [
          "The challenge is to let teams at São Paulo’s Municipal Department of Urban Planning and Licensing update institutional pages and content independently while preserving visual identity and access rules.",
          "Editing is organized around controlled blocks and settings: editors compose pages, choose media and adjust presentation within the boundaries of the design system."
        ]
      },
      {
        "id": "architecture",
        "title": "A reusable foundation with clear responsibilities",
        "paragraphs": [
          "Next.js and Payload CMS run in the same application. Schemas define manageable content; React components present the data; domain rules and integrations live in separate layers.",
          "Pages, media, users and themes have their own models. Header, footer and institutional settings are globals, avoiding repetition across individual pages.",
          "A typed catalog connects available blocks, schemas and renderers. Internal links reference page relationships so slug changes do not invalidate the stored reference."
        ]
      },
      {
        "id": "editing",
        "title": "From composition to publishing",
        "items": [
          "A catalog of 14 editorial blocks, including hero, Lexical rich text, cards, FAQ, images, lightbox galleries, carousels and embedded video.",
          "Drafts, traditional preview and authenticated Live Preview to review composition before publishing at different viewport widths.",
          "A media library with required alternative text, optional captions and image presentation controls.",
          "Configurable navigation and search, page-level SEO and a sitemap driven by public content."
        ]
      },
      {
        "id": "governance",
        "title": "Permissions, lifecycle and traceability",
        "items": [
          "Fixed administrator and editor roles, with shared CMS API access policies; hiding admin controls does not replace authorization.",
          "Public content is restricted to active, published pages. Deactivation and reactivation are independent of draft and publishing status.",
          "Audit logs for page creation, updates, publishing, unpublishing, deactivation and reactivation.",
          "Payload version history and schema evolution that accounts for compatibility with stored content."
        ]
      },
      {
        "id": "design",
        "title": "Visual flexibility within maintainable boundaries",
        "paragraphs": [
          "Presentation uses semantic color tokens, reusable components and controlled variants. Editors adjust appearance without inserting arbitrary CSS.",
          "Global themes and local color choices share contrast and fallback rules. Galleries, carousels and navigation document focus, keyboard and reduced-motion behavior."
        ]
      },
      {
        "id": "contribution",
        "title": "My contribution and continued development",
        "paragraphs": [
          "I was the lead developer of the reusable foundation during my SMUL internship, connecting CMS architecture to the editing experience and page presentation.",
          "The documentation records validation of page composition, preview, permissions, navigation, media and schema compatibility. This project focuses on the editorial platform; its application to Meu Imóvel Regular has a separate case study."
        ]
      }
    ],
    "links": [
      {
        "label": "Platform application: Meu Imóvel Regular",
        "href": "/en/work/meu-imovel-regular"
      }
    ]
  },
  "cozinha-ai": {
    "sections": [
      {
        "id": "section-1",
        "title": "Context and problem",
        "paragraphs": [
          "The challenge of using available ingredients inspired a mobile app with personalized recipes based on preferences and dietary goals. A 2025 project at Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Engineering and backend",
        "items": [
          "Software engineering and backend development in a four-person team.",
          "Node.js and Express REST API separating controllers, services and data access.",
          "Dedicated Gemini API integration with quota control and credential protection.",
          "Firestore for users, history and favorites; Firebase Authentication and route token validation."
        ]
      },
      {
        "id": "section-3",
        "title": "Scope and evolution",
        "paragraphs": [
          "The project documents recipe generation, favorites, history and account management. Full CI/CD, automated tests, Secret Manager and MFA are listed as future improvements. Contributions were made as a team."
        ]
      }
    ],
    "links": [
      {
        "label": "Backend · GitHub",
        "href": "https://github.com/RafaSantos19/Cozinha.AI-API"
      },
      {
        "label": "Frontend · GitHub",
        "href": "https://github.com/yNakidori/cozinha.IA"
      }
    ]
  },
  "roll-and-play": {
    "sections": [
      {
        "id": "section-1",
        "title": "Context and problem",
        "paragraphs": [
          "Fragmented tools make RPG campaigns harder to organize, especially for beginners. The proposal brings essential tools together for game masters and players. A 2025 academic project by four students."
        ]
      },
      {
        "id": "section-2",
        "title": "Planned scope",
        "items": [
          "RPG rooms with invitations and participant management.",
          "Character sheets, chat and session event history.",
          "Virtual dice rolls and game-master tools.",
          "React, Node.js, Cloud Firestore and Docker in the specified architecture."
        ]
      },
      {
        "id": "section-3",
        "title": "Research and contribution",
        "paragraphs": [
          "I was part of the academic project team. Documents record requirements, UX research, personas and wireframes. They do not confirm final implementation of all features or usability test results."
        ]
      }
    ]
  },
  "miautec": {
    "sections": [
      {
        "id": "section-1",
        "title": "Context and problem",
        "paragraphs": [
          "Cats sheltered by the Fatec Zona Leste community needed more visibility and support. This 2023 academic project proposes a central place for responsible adoption, care information and donations."
        ]
      },
      {
        "id": "section-2",
        "title": "Planned scope",
        "items": [
          "Animal profiles with photos, descriptions and caregiver contacts.",
          "Educational content and responsible adoption guidance.",
          "Adoption center information, QR-code donations and a newsletter.",
          "A responsive HTML, CSS and JavaScript interface."
        ]
      },
      {
        "id": "section-3",
        "title": "My contribution",
        "paragraphs": [
          "I joined the planning and documentation team: product vision, functional and non-functional requirements and seven use-case specifications. Features are presented as planned scope."
        ]
      }
    ]
  },
  "estudio-sobrancelhas": {
    "sections": [
      {
        "id": "section-1",
        "title": "Context and problem",
        "paragraphs": [
          "Digitize beauty-service bookings to improve communication between customers and the professional. A 2023 interdisciplinary project with five developers at Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Planned scope",
        "items": [
          "Customer and administrator profiles, service catalog and available appointments.",
          "Booking, cancellation and rescheduling governed by business rules.",
          "Deposit payment and email confirmation planned in the workflow.",
          "MVC architecture with Node.js and MySQL, plus HTML, CSS and JavaScript on the frontend."
        ]
      },
      {
        "id": "section-3",
        "title": "My contribution",
        "paragraphs": [
          "I contributed to team documentation of requirements, business rules, use cases and activity diagrams. Documents do not prove final implementation or confirm which payment provider was used."
        ]
      }
    ]
  },
  "meu-imovel-regular": {
    "sections": [
      {
        "id": "context",
        "title": "Preserve content and prepare for continuity",
        "paragraphs": [
          "With the previous portal unavailable, migration starts from preserved WordPress code, a database dump and uploads. The goal is to transfer content and references into the new platform while keeping them editable by the institutional team.",
          "This project uses the CMS foundation I developed at SMUL. The focus here is legacy analysis, data conversion, reference integrity and import operations. The platform’s editorial architecture is covered in the separate CMS case study."
        ]
      },
      {
        "id": "migration-mapping",
        "title": "From legacy pages to structured content",
        "paragraphs": [
          "The inventory starts from the available WordPress code, database dump and uploads. Each page is mapped into sections, text, images, documents and links before conversion into Payload blocks.",
          "The editorial scope covers ten pages, including Home, Understanding the Law, Benefits, Property Status, FAQ, Guide and regularization categories, plus the header and footer.",
          "The approach preserves content and reading order while adapting presentation to the new component catalog. Importing guidance and documents does not implement the business rules of the services they describe."
        ]
      },
      {
        "id": "migration-engineering",
        "title": "Imports designed for repetition and recovery",
        "items": [
          "Dry runs without writes, source validation and per-page reports identify outstanding issues before applying the import.",
          "Two-pass import: media and draft pages first, then cross-page references and header and footer configuration.",
          "A manifest and checkpoints map source to destination, support recovery and prevent duplicate media or unnecessary revisions on an unchanged rerun.",
          "Conflicts after manual editing or publishing stop the operation to protect existing content.",
          "Legacy page links are converted to local destinations; PDFs and manuals are linked to the media library, and unresolved references are reported."
        ]
      },
      {
        "id": "migration-validation",
        "title": "What was validated and what comes next",
        "paragraphs": [
          "The temporary PostgreSQL integration report records ten pages imported as drafts. The complete batch, including header and footer, associated 57 media items; a second run preserved revisions and counts. Validation also covered conflicts and conversion of legacy-domain links.",
          "These figures describe the test scenario rather than a production release. Visual and institutional review, verification of external services and content release remain subsequent steps."
        ]
      }
    ],
    "links": [
      {
        "label": "Explore the institutional CMS platform",
        "href": "/en/work/smul-cms"
      }
    ]
  }
} satisfies ProjectCaseTranslations;
