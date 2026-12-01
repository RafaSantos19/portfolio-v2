---
title: "Building a reusable CMS architecture"
description: "How I organized an editorial foundation with Next.js and Payload CMS, separating content, presentation and access rules to support evolution."
categories: [architecture, engineering]
status: published
publishedAt: "2026-12-01"
---

An institutional CMS serves two different workflows. Editorial teams need to update information without requesting code changes. Developers need to keep pages consistent and evolve the application without breaking stored content.

While developing the CMS foundation at SMUL, I worked at this boundary with Next.js and Payload CMS. The goal was a reusable structure for institutional pages, combining composition flexibility with clear maintenance boundaries.

This article explains some decisions behind that foundation and how they relate to the Meu Imóvel Regular portal migration.

## Separate content, presentation and domain rules

A page can contain guidance, documents, images and links to services. These elements have editorial requirements, but they do not need to contain the business rules of the services they describe.

The organization therefore separates responsibilities:

| Layer | Responsibility |
| --- | --- |
| CMS schemas | Define the fields that can be edited |
| Components | Present the data for each block |
| Domain | Hold pure business rules |
| Integrations | Connect authentication, data and external services |
| Routes | Compose the reading and presentation flow |

Block schemas live in `src/blocks/*/config.ts`, while presentation components live in `Component.tsx`. Domain rules and integrations have their own directories.

This distinction helps answer a practical question: **is this a content edit or a change in system behavior?** Updating guidance belongs in the CMS. Implementing an eligibility rule requires code and domain validation.

## Compose pages from a block catalog

The editorial block is the unit of composition. A page can combine a hero, rich text, cards, frequently asked questions and calls to action according to its purpose.

A composition might look like this:

```text
Page hero
→ Rich-text introduction
→ Information cards
→ Frequently asked questions
→ Call to action
```

A typed catalog connects available blocks to their schemas and rendering components. TypeScript can verify that relationship rather than relying only on remembering every place that needs an update.

Granularity matters too. Creating a new block for every visual difference expands the catalog and its maintenance cost. When editorial intent stays the same, a variant may be a better fit. A different content structure or meaning may justify a dedicated block.

## Offer choices the system can support

Editorial autonomy does not require exposing every CSS property in the admin panel. Presentation uses components, semantic tokens and controlled options.

For example, a hero can offer defined presentation models. The following illustrative contract simplifies that idea:

```ts
type HeroVariant = "default" | "centered" | "split";

type HeroContent = {
  title: string;
  description?: string;
  variant: HeroVariant;
};
```

Editors choose among options the components know how to present. The development team remains responsible for responsive layout, contrast and behavior.

There is a cost: the catalog must evolve when a legitimate need falls outside its current capabilities. In return, each page avoids an unrestricted combination of styles that will be difficult to maintain later.

> Reuse works better when the contract makes clear what can vary and what must remain consistent.

## Keep global information outside individual pages

Headers, footers and institutional settings do not belong to one particular page. In Payload, these values live in global structures.

That avoids entering the same contact information or navigation menu in multiple documents. Blocks handle local content; site composition uses shared values where needed.

Internal links also deserve a common contract. In the CMS foundation, they can reference page relationships. The public URL is resolved from that reference, reducing dependence on manually repeated slugs.

## Make publishing part of the architecture

Saving content, publishing it and deactivating a page are different actions. Payload’s editorial status coexists with a lifecycle state.

| State | Public behavior |
| --- | --- |
| Active and published | Can be displayed |
| Active and draft | Not displayed publicly |
| Inactive | Not displayed publicly |

This rule must be reflected in public queries and link resolution. Hiding a button in the admin panel is insufficient.

Administrator and editor roles have access policies enforced through the CMS APIs. Preview also requires authorization: being able to read a draft is different from reading a public page.

Version history preserves content states, while audit logs record editorial actions. These responsibilities complement each other.

## Evolve without forgetting stored content

Changing a field type or removing a variant may look like a small code change. For a page stored in the database, it can change the meaning of the data or prevent rendering.

The foundation documents schema evolution and keeps checks using old and new content. Validation scenarios also cover page composition, links, media, preview and permissions.

I assess a change in two directions:

- Can new content express the current requirement?
- Is existing content still interpreted correctly?

## Apply the foundation to an existing portal

The Meu Imóvel Regular migration is a concrete application of this platform. The challenge becomes mapping WordPress/Live Composer pages into blocks, preserving references and importing the content through a controlled process.

The CMS foundation provides the editorial destination. Importers have a different responsibility: translate legacy content, identify conflicts and prepare it for review. That is why these efforts have separate portfolio case studies.

My takeaway is that a reusable CMS depends on boundaries as much as components. A useful foundation supports frequent editorial changes while keeping rules that require technical treatment explicit.

Read more in the [SMUL institutional CMS](/en/work/smul-cms) and [Meu Imóvel Regular migration](/en/work/meu-imovel-regular) case studies.
