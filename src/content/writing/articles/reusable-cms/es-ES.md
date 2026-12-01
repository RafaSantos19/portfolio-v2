---
title: "Construir una arquitectura de CMS reutilizable"
description: "Cómo organicé una base editorial con Next.js y Payload CMS, separando contenido, presentación y reglas de acceso para facilitar su evolución."
categories: [architecture, engineering]
status: published
publishedAt: "2026-12-01"
---

Un CMS institucional atiende dos rutinas diferentes. El equipo editorial necesita actualizar información sin solicitar cambios de código. Quien desarrolla necesita mantener la consistencia de las páginas y evolucionar la aplicación sin romper el contenido almacenado.

Durante el desarrollo de la base de CMS de SMUL, trabajé en ese límite con Next.js y Payload CMS. El objetivo era una estructura reutilizable para páginas institucionales, con flexibilidad de composición y límites claros de mantenimiento.

En este artículo explico algunas decisiones de esa base y su relación con la migración del portal Meu Imóvel Regular.

## Separar contenido, presentación y dominio

Una página puede incluir orientaciones, documentos, imágenes y enlaces a servicios. Estos elementos tienen necesidades editoriales, pero no necesitan contener las reglas de negocio de los servicios que describen.

Por eso, la organización distingue responsabilidades:

| Capa | Responsabilidad |
| --- | --- |
| Schemas del CMS | Definir los campos editables |
| Componentes | Presentar los datos de cada bloque |
| Dominio | Concentrar reglas de negocio puras |
| Integraciones | Conectar autenticación, datos y servicios externos |
| Rutas | Componer el flujo de lectura y presentación |

Los schemas de los bloques están en `src/blocks/*/config.ts`, mientras que sus componentes de presentación están en `Component.tsx`. Las reglas de dominio y las integraciones tienen directorios propios.

Esta separación ayuda a responder una pregunta práctica: **¿este cambio es una edición de contenido o una modificación del comportamiento del sistema?** Actualizar una orientación corresponde al CMS. Implementar una regla de elegibilidad requiere código y validación de dominio.

## Componer páginas con un catálogo de bloques

El bloque editorial es la unidad de composición. Una página puede combinar cabecera principal, texto enriquecido, tarjetas, preguntas frecuentes y llamadas a la acción según su finalidad.

Una composición posible es:

```text
Cabecera de la página
→ Introducción en texto enriquecido
→ Tarjetas informativas
→ Preguntas frecuentes
→ Llamada a la acción
```

El catálogo tipado relaciona los bloques disponibles con sus schemas y componentes de presentación. TypeScript puede comprobar esa relación, evitando depender únicamente de recordar todos los puntos que deben actualizarse.

También importa la granularidad. Crear un bloque nuevo para cada diferencia visual aumenta el catálogo y su coste de mantenimiento. Si la intención editorial es la misma, una variante puede ser más adecuada. Un cambio en la estructura o el significado del contenido puede justificar un bloque propio.

## Ofrecer opciones que el sistema pueda mantener

Dar autonomía editorial no exige exponer todas las propiedades CSS en el panel. La presentación utiliza componentes, tokens semánticos y opciones controladas.

Por ejemplo, una cabecera puede ofrecer modelos de presentación definidos. Este contrato ilustrativo simplifica la idea:

```ts
type HeroVariant = "default" | "centered" | "split";

type HeroContent = {
  title: string;
  description?: string;
  variant: HeroVariant;
};
```

El editor elige entre opciones que los componentes saben presentar. El equipo de desarrollo sigue siendo responsable de la adaptación a pantallas, el contraste y el comportamiento.

Esta decisión tiene un coste: el catálogo debe evolucionar cuando aparece una necesidad legítima que todavía no representa. A cambio, cada página evita una combinación libre de estilos difícil de mantener después.

> La reutilización funciona mejor cuando el contrato deja claro qué puede variar y qué debe permanecer consistente.

## Mantener la información global fuera de las páginas

La cabecera, el pie y la configuración institucional no pertenecen a una página específica. En Payload, estos datos viven en estructuras globales.

Así se evita registrar el mismo contacto o menú en varios documentos. Los bloques se ocupan del contenido local; la composición del sitio utiliza los valores compartidos donde hacen falta.

Los enlaces internos también necesitan un contrato común. En la base CMS pueden apuntar a relaciones con páginas. La URL pública se resuelve a partir de esa referencia, reduciendo la dependencia de slugs repetidos manualmente.

## Tratar la publicación como parte de la arquitectura

Guardar contenido, publicarlo y desactivar una página son acciones distintas. El estado editorial de Payload convive con un estado de ciclo de vida.

| Estado | Comportamiento público |
| --- | --- |
| Activa y publicada | Puede mostrarse |
| Activa y en borrador | No se muestra públicamente |
| Inactiva | No se muestra públicamente |

Esta regla debe reflejarse en las consultas públicas y en la resolución de enlaces. Ocultar un botón en el panel no es suficiente.

Los roles de administrador y editor tienen políticas de acceso aplicadas por las APIs del CMS. La vista previa también requiere autorización: consultar un borrador es distinto de leer una página pública.

El historial de versiones conserva estados del contenido, mientras que los registros de auditoría documentan acciones editoriales. Son responsabilidades complementarias.

## Evolucionar sin olvidar el contenido almacenado

Cambiar el tipo de un campo o eliminar una variante puede parecer una modificación pequeña del código. Para una página guardada en la base de datos, puede alterar el significado de los datos o impedir su presentación.

La base documenta la evolución de schemas y mantiene comprobaciones con contenido antiguo y nuevo. Los escenarios de validación también cubren composición de páginas, enlaces, medios, preview y permisos.

Mi criterio es evaluar un cambio en dos direcciones:

- ¿El contenido nuevo puede expresar la necesidad actual?
- ¿El contenido existente sigue interpretándose correctamente?

## Aplicar la base a un portal existente

La migración de Meu Imóvel Regular es una aplicación concreta de esta plataforma. El reto pasa a ser mapear páginas WordPress/Live Composer a bloques, preservar referencias e importar el acervo mediante un proceso controlado.

La base CMS proporciona el destino editorial. Los importadores tienen otra responsabilidad: traducir el legado, identificar conflictos y preparar el contenido para revisión. Por eso estos trabajos tienen casos separados en el portafolio.

El aprendizaje es que un CMS reutilizable depende tanto de sus límites como de sus componentes. Una base útil permite editar lo que cambia con frecuencia y mantiene explícitas las reglas que requieren tratamiento técnico.

Puedes consultar los casos del [CMS institucional de SMUL](/es/work/smul-cms) y de la [migración de Meu Imóvel Regular](/es/work/meu-imovel-regular).
