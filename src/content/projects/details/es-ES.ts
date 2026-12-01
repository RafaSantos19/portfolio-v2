import type { ProjectCaseTranslations } from "./types";

export const cases = {
  "leafon": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto y problema",
        "paragraphs": [
          "El seguimiento del cultivo y el riego manual pueden dificultar el cuidado de huertos urbanos y domésticos. Leaf.ON conecta sensores, una API REST y aplicaciones Web, Android y Desktop. Proyecto de 2026 desarrollado por dos estudiantes en Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Arquitectura y alcance",
        "items": [
          "Backend en Kotlin y Spring Boot con capas Controller, Service y Repository.",
          "Telemetría y comandos de riego asíncronos mediante MQTT.",
          "Historial de lecturas, autenticación JWT y riego manual y automático.",
          "Kotlin Multiplatform para integrar las aplicaciones."
        ]
      },
      {
        "id": "section-3",
        "title": "Participación y resultado",
        "paragraphs": [
          "Integré el equipo de dos estudiantes. La documentación registra la entrega del sistema integrado en un entorno controlado, con dispositivo IoT funcional y riego manual y automático. No individualiza la autoría de las implementaciones ni presenta resultados cuantitativos."
        ]
      }
    ]
  },
  "smul-cms": {
    "sections": [
      {
        "id": "context",
        "title": "Autonomía editorial con consistencia",
        "paragraphs": [
          "El reto es permitir que los equipos de la Secretaría Municipal de Urbanismo y Licencias de São Paulo actualicen páginas y contenidos institucionales con autonomía, preservando la identidad visual y las reglas de acceso.",
          "La edición se organiza mediante bloques y configuraciones controladas: los editores componen páginas, eligen medios y ajustan la presentación dentro de los límites del sistema de diseño."
        ]
      },
      {
        "id": "architecture",
        "title": "Una base reutilizable con responsabilidades claras",
        "paragraphs": [
          "Next.js y Payload CMS conviven en la misma aplicación. Los schemas definen el contenido administrable; los componentes React presentan los datos; las reglas de dominio y las integraciones permanecen en capas separadas.",
          "Páginas, medios, usuarios y temas tienen modelos propios. Cabecera, pie y configuración institucional son globales, evitando repetir información en cada página.",
          "Un catálogo tipado conecta los bloques disponibles, sus schemas y renderizadores. Los enlaces internos usan relaciones con páginas para que cambiar un slug no invalide la referencia almacenada."
        ]
      },
      {
        "id": "editing",
        "title": "De la composición a la publicación",
        "items": [
          "Catálogo de 14 bloques editoriales: cabecera principal, texto enriquecido con Lexical, tarjetas, FAQ, imágenes, galerías con lightbox, carruseles y vídeo integrado.",
          "Borradores, vista previa tradicional y Live Preview autenticado para revisar la composición antes de publicar en distintos tamaños de pantalla.",
          "Biblioteca de medios con texto alternativo obligatorio, leyendas opcionales y controles de presentación de imágenes.",
          "Navegación y búsqueda configurables, SEO por página y sitemap basado en el contenido público."
        ]
      },
      {
        "id": "governance",
        "title": "Permisos, ciclo de vida y trazabilidad",
        "items": [
          "Roles fijos de administrador y editor, con políticas de acceso compartidas por las APIs del CMS; ocultar controles no sustituye la autorización.",
          "Contenido público limitado a páginas activas y publicadas. Desactivación y reactivación independientes del estado de borrador o publicación.",
          "Registros de auditoría para creación, modificación, publicación, retirada, desactivación y reactivación de páginas.",
          "Historial de versiones de Payload y evolución de schemas que preserva la compatibilidad del contenido almacenado."
        ]
      },
      {
        "id": "design",
        "title": "Flexibilidad visual con límites de mantenimiento",
        "paragraphs": [
          "La presentación utiliza tokens semánticos de color, componentes reutilizables y variantes controladas. Los editores ajustan la apariencia sin introducir CSS arbitrario.",
          "Los temas globales y los colores locales comparten reglas de contraste y fallback. Galerías, carruseles y navegación documentan el tratamiento del foco, el teclado y la preferencia por movimiento reducido."
        ]
      },
      {
        "id": "contribution",
        "title": "Mi participación y evolución",
        "paragraphs": [
          "Fui el desarrollador principal de la base reutilizable durante mis prácticas en SMUL, conectando la arquitectura del CMS con la experiencia de edición y la presentación de páginas.",
          "La documentación registra validaciones de composición, preview, permisos, navegación, medios y compatibilidad de schemas. Este proyecto se centra en la plataforma editorial; su aplicación a Meu Imóvel Regular se presenta en un caso separado."
        ]
      }
    ],
    "links": [
      {
        "label": "Aplicación de la plataforma: Meu Imóvel Regular",
        "href": "/es/work/meu-imovel-regular"
      }
    ]
  },
  "cozinha-ai": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto y problema",
        "paragraphs": [
          "La dificultad de aprovechar los ingredientes disponibles motivó una aplicación móvil de recetas personalizadas según preferencias y objetivos alimentarios. Proyecto de 2025 en Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Ingeniería y backend",
        "items": [
          "Ingeniería de software y desarrollo backend en equipo de cuatro integrantes.",
          "API REST con Node.js y Express, separando controllers, services y acceso a datos.",
          "Integración dedicada con Gemini API, control de cuotas y protección de credenciales.",
          "Firestore para usuarios, historial y favoritos; Firebase Authentication y validación de tokens en las rutas."
        ]
      },
      {
        "id": "section-3",
        "title": "Alcance y evolución",
        "paragraphs": [
          "El proyecto documenta generación de recetas, favoritos, historial y gestión de cuentas. CI/CD completo, pruebas automatizadas, Secret Manager y MFA aparecen como mejoras futuras. Las contribuciones se realizaron en equipo."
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
        "title": "Contexto y problema",
        "paragraphs": [
          "Las herramientas fragmentadas dificultan organizar campañas de rol, especialmente para principiantes. La propuesta reúne recursos para directores y jugadores. Proyecto académico de 2025 realizado por cuatro estudiantes."
        ]
      },
      {
        "id": "section-2",
        "title": "Alcance planificado",
        "items": [
          "Salas de rol con invitaciones y gestión de participantes.",
          "Fichas de personajes, chat e historial de eventos de la sesión.",
          "Dados virtuales y herramientas para el director de juego.",
          "React, Node.js, Cloud Firestore y Docker en la arquitectura especificada."
        ]
      },
      {
        "id": "section-3",
        "title": "Investigación y participación",
        "paragraphs": [
          "Integré el equipo académico. Los documentos registran requisitos, investigación UX, personas y wireframes. No confirman la implementación final de todas las funciones ni resultados de pruebas de usabilidad."
        ]
      }
    ]
  },
  "miautec": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto y problema",
        "paragraphs": [
          "Los gatos acogidos por la comunidad de Fatec Zona Leste necesitaban más visibilidad y apoyo. El proyecto académico de 2023 propone centralizar información sobre adopción responsable, cuidados y donaciones."
        ]
      },
      {
        "id": "section-2",
        "title": "Alcance planificado",
        "items": [
          "Perfiles de animales con fotos, descripciones y contacto de cuidadores.",
          "Contenido educativo y orientación para la adopción responsable.",
          "Centros de adopción, donaciones por QR y newsletter.",
          "Interfaz adaptable con HTML, CSS y JavaScript."
        ]
      },
      {
        "id": "section-3",
        "title": "Mi participación",
        "paragraphs": [
          "Integré el equipo de planificación y documentación: visión de producto, requisitos funcionales y no funcionales y siete casos de uso. Las funciones se presentan como alcance planificado."
        ]
      }
    ]
  },
  "estudio-sobrancelhas": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto y problema",
        "paragraphs": [
          "Digitalizar las reservas de servicios estéticos para facilitar la comunicación entre clientes y la profesional. Proyecto interdisciplinar de 2023 con cinco desarrolladores en Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Alcance planificado",
        "items": [
          "Perfiles de cliente y administrador, catálogo de servicios y consulta de horarios.",
          "Reservas, cancelación y cambios según las reglas de negocio.",
          "Pago de anticipo y confirmación por correo previstos en el flujo.",
          "Arquitectura MVC con Node.js y MySQL y frontend en HTML, CSS y JavaScript."
        ]
      },
      {
        "id": "section-3",
        "title": "Mi participación",
        "paragraphs": [
          "Participé en la documentación en equipo de requisitos, reglas de negocio, casos de uso y diagramas de actividades. Los documentos no prueban la implementación final ni confirman el proveedor de pagos utilizado."
        ]
      }
    ]
  },
  "meu-imovel-regular": {
    "sections": [
      {
        "id": "context",
        "title": "Preservar el contenido y preparar la continuidad",
        "paragraphs": [
          "Con el portal anterior indisponible, la migración parte del acervo conservado de WordPress: código, dump y uploads. El objetivo es transportar contenido y referencias a la nueva plataforma, manteniendo el material editable por el equipo institucional.",
          "Este proyecto utiliza la base de CMS que desarrollé en SMUL. Aquí el foco está en el análisis del legado, la conversión de datos, la integridad de referencias y la operación de importación. La arquitectura editorial de la plataforma se detalla en el caso del CMS."
        ]
      },
      {
        "id": "migration-mapping",
        "title": "Del legado al contenido estructurado",
        "paragraphs": [
          "El inventario parte de la copia disponible del código, del dump y de los uploads de WordPress. Cada página se divide en secciones, textos, imágenes, documentos y enlaces antes de convertirla a bloques de Payload.",
          "El alcance editorial comprende diez páginas, entre ellas Inicio, Entender la Ley, Beneficios, Situación del Inmueble, FAQ, Guía y modalidades de regularización, además de cabecera y pie.",
          "La estrategia preserva contenido y orden de lectura, adaptando la presentación al nuevo catálogo de componentes. Importar orientaciones y documentos no equivale a implementar las reglas de negocio de los servicios mencionados."
        ]
      },
      {
        "id": "migration-engineering",
        "title": "Importación preparada para repetirse y retomarse",
        "items": [
          "Simulación sin escrituras, validación previa de fuentes e informes por página para identificar pendientes antes de aplicar la carga.",
          "Importación en dos pasadas: primero medios y páginas en borrador; después referencias entre páginas y configuración de cabecera y pie.",
          "Manifiesto y checkpoints relacionan origen y destino, permiten retomar y evitan duplicar medios o crear revisiones innecesarias en una repetición sin cambios.",
          "Los conflictos tras una edición manual o publicación detienen la operación para proteger el contenido.",
          "Los enlaces del dominio antiguo se convierten a destinos locales; los PDF y manuales se asocian a la biblioteca de medios, y las referencias sin correspondencia aparecen en el informe."
        ]
      },
      {
        "id": "migration-validation",
        "title": "Qué se validó y qué viene después",
        "paragraphs": [
          "El informe de integración en PostgreSQL temporal registra diez páginas importadas como borradores. El lote completo, con cabecera y pie, asoció 57 medios; la segunda ejecución preservó revisiones y cantidades. La validación también cubrió conflictos y conversión de enlaces del dominio anterior.",
          "Estas cifras describen el escenario de prueba, no una publicación en producción. La revisión visual e institucional, la verificación de servicios externos y la liberación del contenido siguen como etapas posteriores."
        ]
      }
    ],
    "links": [
      {
        "label": "Conoce la plataforma CMS institucional",
        "href": "/es/work/smul-cms"
      }
    ]
  }
} satisfies ProjectCaseTranslations;
