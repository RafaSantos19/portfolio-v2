# Portfolio V2 — Project Context & Living Documentation

> Documento vivo para orientar o desenvolvimento do **Portfolio V2**, registrar decisões técnicas e servir como contexto para agentes de IA.
>
> **Regra principal:** este arquivo deve ser atualizado conforme decisões importantes forem tomadas. Não duplicar informação desnecessária; registrar apenas o que ajuda a manter consistência de produto, design e implementação.


> **Estado em 2026-12-02:** as quatro páginas principais existem em `/pt`, `/en` e `/es`. Os sete projetos possuem cases em `/[locale]/work/[slug]`, com conteúdo TypeScript tipado e galeria opcional. Artigos usam `.md` com frontmatter YAML; `reusable-cms` está marcado como publicado nos três idiomas para avaliação local. A Home destaca CMS institucional, Meu Imóvel Regular, Leaf.ON e Cozinha.AI; processo e capacidades permanecem no código, fora da composição atual.
>
> Consulte [Arquitetura](ARCHITECTURE.md), [Sistema de design](DESIGN_SYSTEM.md), [Histórico](CHANGELOG.md) e [Roadmap](ROADMAP.md) para o estado implementado e as pendências. Trechos abaixo que descrevem referências, ideias e decisões antigas são históricos; as seções de implementação foram atualizadas para refletir o código atual.

---

## 1. Visão do Projeto

O Portfolio V2 é um site pessoal/profissional com três objetivos simultâneos:

1. **Apresentação profissional** para recrutadores, Tech Leads e hiring managers.
2. **Vitrine de trabalho** com projetos, case studies e escrita técnica.
3. **Canal comercial** para possíveis clientes de desenvolvimento de software.

O site **não deve parecer apenas um currículo online**.

A experiência deve transmitir:

- clareza;
- competência técnica;
- pensamento de produto;
- cuidado visual;
- personalidade;
- profundidade quando o usuário decide explorar.

Princípio de produto:

> **Simples de usar, sofisticado de observar e profundo quando explorado.**

---

## 2. Público-Alvo

### Primário

- Tech Recruiters;
- Tech Leads;
- Hiring Managers;
- Desenvolvedores responsáveis por processos seletivos;
- Potenciais clientes de software.

### Secundário

- Outros desenvolvedores;
- Pessoas interessadas em artigos e estudos;
- Possíveis colaboradores;
- Pessoas que encontrem o site através de busca orgânica.

---

## 3. Posicionamento

A comunicação principal deve evitar descrições genéricas como:

> “Desenvolvedor apaixonado por tecnologia.”

Direção atual:

> **I build web products and internal systems.**

Complemento:

> **Full Stack Developer working across requirements, architecture and implementation.**

A proposta deve comunicar que o trabalho não começa no código.

Fluxo mental desejado:

```text
Problem
  ↓
Requirements
  ↓
Architecture
  ↓
Implementation
  ↓
Delivery
```

Narrativa profissional:

```text
Support / Infrastructure
        ↓
Automation
        ↓
Development
        ↓
Web Systems
        ↓
Architecture / Product
```

---

## 4. Princípios de Design

### 4.1 Clareza

Em poucos segundos, um visitante deve conseguir responder:

- Quem é Rafael?
- O que ele faz?
- Que tipo de problema resolve?
- Onde trabalhou?
- Quais projetos construiu?
- Como entrar em contato?

### 4.2 Simplicidade intencional

Cada elemento visual precisa justificar sua existência através de pelo menos um dos seguintes:

- hierarquia;
- navegação;
- compreensão;
- feedback;
- identidade;
- interação.

Evitar adicionar componentes apenas para demonstrar conhecimento de bibliotecas.

### 4.3 Criatividade com restrição

O efeito “wow” deve vir de:

- composição;
- tipografia;
- motion;
- detalhes;
- mídia dos projetos;
- microinterações;
- consistência visual.

Evitar:

- excesso de 3D;
- WebGL sem necessidade;
- grandes efeitos decorativos;
- cursor customizado sem função;
- scroll hijacking;
- loading screens longas;
- animação em todos os elementos;
- visual SaaS genérico.

### 4.4 Conteúdo > tecnologia

A tecnologia deve aparecer como meio para resolver problemas.

Evitar apresentar a Home como uma parede de logos.

---

## 5. Referências de Direção

As referências não devem ser copiadas visualmente. Cada uma serve para um aspecto específico.

### Ted — `tedawf.com`

Referência para:

- clareza;
- baixa densidade visual;
- experiência profissional;
- projetos;
- writing;
- ausência de distrações.

### Jason Cameron — `jasoncameron.dev`

Referência para:

- personalidade técnica;
- estética Unix-like;
- linguagem utilitária;
- sensação de “developer workspace”.

### Binil — `thegr8binil.me`

Referência para:

- motion;
- acabamento;
- apresentação de case studies;
- problema → decisão → trade-off → resultado;
- abordagem comercial.

### Paras — `parasshenmare.vercel.app`

Referência para:

- capabilities;
- apresentação voltada a clientes;
- prova social futura;
- clareza comercial.

### Duy — `duyle.dev`

Referência para:

- microinterações;
- “wow” discreto;
- pequenos momentos interativos;
- UI com personalidade sem exagero.

---

## 6. Arquitetura da Home

A composição atual é mais curta que o wireframe original:

```text
Navbar
↓
Hero
↓
Selected Work
↓
Experience
↓
Recent Writing, quando houver publicação no idioma
↓
Final CTA
↓
Footer
```

Interactive Signature e Capabilities foram implementados na transposição inicial, mas foram retirados da Home. Podem ser reavaliados sem pressupor que devam voltar.

### 6.1 Navbar

Direção:

```text
Rafael.   Home   Work   About   Writing      Let's Talk ↗   Theme   PT/EN/ES
```

Requisitos:

- fácil de entender;
- sticky;
- CTA comercial discreto;
- idioma e tema visualmente secundários;
- controles de idioma e tema acessíveis durante a rolagem.

### 6.2 Hero

Conteúdo-base:

```text
Hey, I'm Rafael.

I build web products
and internal systems.

Full Stack Developer working across
requirements, architecture and implementation.

[ See my work ] [ Resume ↗ ]

GitHub · LinkedIn · Email

Available for selected freelance projects.
São Paulo, Brazil.
```

### 6.3 Interactive Signature (fora da Home atual)

Objetivo: criar um pequeno momento memorável.

Estrutura:

```text
Requirements → Architecture → Backend → Frontend → Delivery
```

Direção de interação:

- nodes conectados;
- progressão visual;
- ativação por hover ou entrada no viewport;
- sem loop agressivo;
- duração curta;
- suporte a `prefers-reduced-motion`.

### 6.4 Selected Work

É a seção de maior importância após o Hero.

Cada projeto deve mostrar:

- contexto;
- problema;
- mídia forte;
- descrição;
- role;
- context;
- stack;
- acesso ao case study.

Evitar cards genéricos repetidos.

### 6.5 Experience

Compacta.

Estrutura:

```text
Year
Company
Role
Short description
```

Pode utilizar:

```text
[ Work ] [ Education ]
```

A Home não deve reproduzir o CV inteiro.

### 6.6 Capabilities (fora da Home atual)

Conteúdo inicial:

1. Web Applications
2. Internal Tools & Systems
3. Frontend & Design Systems
4. Integrations & Automation

A linguagem deve falar sobre **o que pode ser entregue**, não apenas ferramentas.

### 6.7 Recent Writing

Layout editorial.

Cada entrada:

- título;
- descrição curta;
- categorias;
- data;
- tempo de leitura.

Não mostrar views inicialmente.

### 6.8 Final CTA

Direção atual:

> **Have a problem worth solving?**

CTA:

> **Let's talk ↗**

Tom comercial, porém sem parecer uma landing page de agência.

---

## 7. Stack Técnica

### Base

- Next.js
- TypeScript
- React

### Styling

Direção atual:

- Tailwind CSS v4 para estilos de componentes;
- shadcn/ui para primitivas de interação, começando por `Button`;
- CSS Variables;
- design tokens;
- CSS global para foundation/reset/tokens e estilos específicos de animação, navbar e prosa na camada `components`.

### Motion

- CSS para efeitos simples;
- Motion for React para animações de UI;
- GSAP apenas para sequências mais específicas/complexas.

### Conteúdo

- JSON → textos simples de UI / labels;
- TypeScript → páginas, projetos e cases estruturados;
- Markdown comum com frontmatter YAML → artigos.

### Deploy

Preferência inicial:

- Vercel.

### CMS

**Não é requisito inicial.**

Payload CMS pode ser integrado futuramente se houver necessidade real.

---

## 8. Estrutura de Pastas

Estrutura principal implementada:

```text
src/
├── app/[locale]/(site)/        # Home, Work, About, Writing e rotas [slug]
├── components/{ui,layout,shared}/
├── features/{projects,writing,experience}/
├── content/
│   ├── pages/                # Conteúdo estruturado das páginas
│   ├── projects/             # Metadados, traduções e detalhes dos cases
│   └── writing/articles/     # Markdown por slug e idioma
├── i18n/messages/            # JSON por idioma
├── styles/tokens/            # Cores, tipografia, espaçamento, raio e movimento
├── lib/appearance.ts
└── config/{navigation,site}.ts
```

---

## 9. Regras de Organização de Componentes

### `components/ui`

Primitivos sem contexto de negócio.

Exemplos:

```text
Button
Link
Tag
Container
Heading
Divider
IconButton
```

Regra:

> Um componente de UI não deve saber nada sobre projetos, artigos, Rafael ou experiência profissional.

### `components/layout`

Componentes estruturais globais:

```text
Navbar
Footer
PageContainer
Section
```

### `components/shared`

Componentes compostos e reutilizados em mais de uma página:

```text
ProjectPreview
ArticlePreview
SocialLinks
StackList
SectionHeading
```

### Componentes locais de página

Se um componente só é usado por uma página:

```text
app/[locale]/(site)/_components/
```

Não mover automaticamente para `components/`.

Regra:

> **Promover para shared somente quando a reutilização existir de fato.**

### `features`

Utilizar para domínios com comportamento próprio:

```text
projects
writing
```

Exemplo:

```text
features/projects/
├── components/
├── queries.ts
└── types.ts
```

---

## 10. Design Tokens

### 10.1 Filosofia

Separar:

```text
Primitive Tokens
↓
Semantic Tokens
↓
Components
```

Componentes não devem consumir hex diretamente.

Evitar:

```css
color: #17181a;
```

Preferir:

```css
color: var(--text-primary);
```

---

## 11. Paleta Atual

Direção:

```text
Paper
Ink
Rust
Unix Olive
Sand
```

Semântica:

- **Rust** → ação / humano / identidade;
- **Olive** → sistema / tecnologia / processo;
- **Neutros** → maior parte da interface.

Distribuição aproximada:

```text
85% neutros
12% rust
3% olive
```

### Tokens primitivos

```css
:root {
  /* Neutral */
  --paper-50: #faf8f3;
  --paper-100: #f3f0e8;
  --paper-200: #e4ded2;
  --paper-300: #d8d1c4;

  --ink-950: #17181a;
  --ink-800: #343531;
  --ink-600: #66675f;
  --ink-400: #92938a;

  --rule-300: #d8d2c7;
  --rule-400: #c6c0b4;
  --rule-600: #918b81;

  /* Action / Brand */
  --rust-100: #ead4c5;
  --rust-500: #b84f1d;
  --rust-600: #9d4017;
  --rust-700: #813314;

  /* System / Technical */
  --olive-100: #dce1d5;
  --olive-400: #78886a;
  --olive-500: #5f6f52;
  --olive-600: #4d5d43;
}
```

### Tokens semânticos — Light

```css
:root {
  --bg-page: var(--paper-100);
  --bg-section: var(--paper-200);
  --bg-surface: var(--paper-50);
  --bg-surface-strong: var(--paper-300);

  --text-primary: var(--ink-950);
  --text-secondary: var(--ink-600);
  --text-tertiary: var(--ink-400);

  --border-subtle: var(--rule-300);
  --border-default: var(--rule-400);
  --border-strong: var(--rule-600);

  --action: var(--rust-500);
  --action-hover: var(--rust-600);
  --action-active: var(--rust-700);
  --action-soft: var(--rust-100);
  --action-text: #ffffff;

  --signal: var(--olive-500);
  --signal-hover: var(--olive-600);
  --signal-soft: var(--olive-100);

  --focus-ring: var(--olive-400);
}
```

### Tokens semânticos — Dark

```css
[data-theme="dark"] {
  --bg-page: #151715;
  --bg-section: #20231f;
  --bg-surface: #1a1c19;
  --bg-surface-strong: #292d27;

  --text-primary: #eeece4;
  --text-secondary: #a5a79c;
  --text-tertiary: #767a70;

  --border-subtle: #30342e;
  --border-default: #3d423a;
  --border-strong: #5c6257;

  --action: #df6a2e;
  --action-hover: #ef7a3c;
  --action-active: #f38a51;
  --action-soft: #47291d;
  --action-text: #151715;

  --signal: #8fa77c;
  --signal-hover: #a4ba91;
  --signal-soft: #283126;

  --focus-ring: #8fa77c;
}
```

---

## 12. Outros Tokens

### Spacing

Usar escala consistente.

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
  --space-32: 8rem;
}
```

Evitar valores arbitrários sem necessidade.

### Typography

Tokens implementados em `src/styles/tokens/typography.css`:

```css
:root {
  --font-sans: var(--font-schibsted), "Segoe UI", Arial, sans-serif;
  --font-mono: var(--font-jetbrains), "SFMono-Regular", Consolas, monospace;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.5rem;

  --display-sm: clamp(2.25rem, 4.5vw, 3.25rem);
  --display-lg: clamp(2.75rem, 6.4vw, 5.75rem);
}
```

### Motion

Tokens de duração/easing devem existir em CSS e/ou TS conforme necessidade.

---

## 13. Estratégia de Conteúdo

Não utilizar um único formato para tudo.

### JSON

Usar para:

- labels;
- labels de navegação;
- ações comuns;
- mensagens curtas de UI.

Exemplo:

```text
src/i18n/messages/
├── pt-BR.json
├── en-US.json
└── es-ES.json
```

### TypeScript

Usar para conteúdo estruturado de páginas.

Exemplo:

```text
src/content/pages/home/
├── pt-BR.ts
├── en-US.ts
└── es-ES.ts
```

Benefícios:

- tipagem;
- autocomplete;
- validação;
- consistência entre idiomas.

### Markdown comum

Artigos ficam em `src/content/writing/articles/{slug}/{idioma}.md`, com frontmatter YAML validado. `react-markdown` e `remark-gfm` renderizam o corpo no servidor. O status de publicação é independente por idioma; a data vem do frontmatter e o tempo de leitura é calculado. Os cases permanecem em TypeScript, pois suas seções, links e mídias têm contratos estruturados. Consulte os guias de [artigos](../src/content/writing/README.md) e [cases](../src/content/projects/README.md).

---

## 14. Estratégia de Internacionalização

O segmento `[locale]` assume `pt`, `en` ou `es`. Rotas:

```text
/[locale]
/[locale]/work
/[locale]/work/[slug]
/[locale]/about
/[locale]/writing
/[locale]/writing/[slug]
```

Direção atual:

- idioma faz parte da URL;
- suporte atual para PT-BR, EN-US e ES-ES;
- arquitetura deve permitir novos idiomas;
- conteúdo versionado separadamente.

Evitar duplicar dados independentes de idioma.

---

## 15. Conteúdo de Projetos

Dados independentes de tradução ficam em `src/content/projects/metadata.ts`. Os três arquivos de idioma guardam título, descrição, participação e texto alternativo; `details/{idioma}.ts` guarda seções, links e mídia dos cases.

Exemplo:

```ts
{
  id: "smul-cms",
  category: "professional",
  organization: "Secretaria Municipal de Urbanismo e Licenciamento · PMSP",
  stack: ["TypeScript", "Next.js", "React", "Payload CMS", "Lexical"],
  featured: true,
  imageSrc: null,
  imageFit: "contain",
}
```

O exemplo corresponde ao registro atual do CMS. O status `published` indica a existência do case local; o texto do projeto continua distinguindo funcionalidades planejadas de entregas documentadas.

Estrutura ideal de Case Study:

```text
Project Hero
↓
Context
↓
Problem
↓
My Role
↓
Requirements
↓
Architecture
↓
Key Decisions
↓
Implementation
↓
Challenges / Trade-offs
↓
Result
↓
Lessons Learned
↓
Gallery / Demo
↓
CTA
```

---

## 16. Motion Architecture

A implementação usa CSS para microinterações e Motion for React para animar a largura da navbar. GSAP e os diretórios de Motion descritos abaixo continuam como opções futuras.

### Regra geral

Usar a ferramenta mais simples que resolve o problema.

```text
CSS
↓
Motion
↓
GSAP
```

### CSS

Usar para:

- hover;
- focus;
- color transitions;
- underline;
- transform simples.

### Motion for React

Usar para:

- entrance/exit;
- stagger;
- layout transitions;
- state transitions;
- gestures;
- pequenas interações React.

Estrutura:

```text
components/motion/
├── reveal.tsx
├── fade-in.tsx
├── stagger.tsx
└── page-transition.tsx
```

Configuração:

```text
lib/motion/
├── config.ts
├── variants.ts
└── easings.ts
```

### GSAP

Usar apenas quando houver necessidade real:

- timelines;
- sequências;
- SVG;
- scroll choreography;
- animações complexas.

Estrutura:

```text
lib/motion/gsap/
├── setup.ts
├── timelines.ts
└── utils.ts
```

### Server vs Client Components

Não usar `"use client"` globalmente.

Páginas/layouts permanecem Server Components por padrão.

Apenas componentes que usam:

- Motion;
- GSAP;
- browser APIs;
- estado/interação;

devem virar Client Components.

---

## 17. Acessibilidade de Motion

Obrigatório respeitar:

```text
prefers-reduced-motion
```

O CSS atual respeita `prefers-reduced-motion`; um hook só deve ser criado se uma interação cliente precisar dessa leitura.

Nenhum conteúdo importante deve depender de animação para ser compreendido.

---

## 18. Configuração Global

### `config/site.ts`

Centraliza hoje nome, localização, idiomas, retrato, currículo, stack e contatos. A URL pública ainda depende do domínio. Exemplo resumido:

```ts
export const siteConfig = {
  name: "Rafael Santos",
  portrait: { src: "/foto-perfil.png", alt: "Rafael Santos" },
  resume: "/RAFAEL_SANTOS-FULLSTACK.pdf",
  social: {
    github: "...",
    linkedin: "...",
    email: "...",
  },

  locales: ["pt", "en", "es"],
  defaultLocale: "pt",
};
```

### `config/navigation.ts`

Definir rotas por ID.

Não colocar labels diretamente.

Exemplo:

```ts
export const navigation = [
  { id: "home", href: "/" },
  { id: "work", href: "/work" },
  { id: "about", href: "/about" },
  { id: "writing", href: "/writing" },
];
```

Os labels vêm da camada de i18n.

---

## 19. Convenções de Código

### Geral

- TypeScript strict;
- preferir Server Components;
- Client Components somente quando necessário;
- evitar abstração antecipada;
- evitar componentes gigantes;
- evitar prop drilling excessivo;
- preferir composição.

### CSS

- consumir tokens semânticos;
- evitar hex dentro de componentes;
- evitar valores arbitrários quando já existir token;
- CSS Module por componente quando necessário;
- animações simples em CSS.

### Componentes

Regra:

> Extraia um componente quando houver reutilização real, complexidade própria ou ganho claro de legibilidade.

Não criar componente para cada `<div>`.

### Naming

Preferência:

```text
PascalCase → componentes React
camelCase  → funções/variáveis
kebab-case → arquivos/pastas
```

Exemplo:

```text
project-preview.tsx
ProjectPreview
```

---

## 20. Regras para Agentes de IA

Agentes trabalhando neste projeto devem seguir estas regras.

### 20.1 Antes de alterar código

1. Ler este documento.
2. Identificar a área afetada.
3. Preservar decisões existentes.
4. Não introduzir dependências sem necessidade clara.
5. Não alterar arquitetura aprovada sem justificar.

### 20.2 UI

Não introduzir:

- visual SaaS genérico;
- glassmorphism;
- gradientes decorativos;
- grandes sombras;
- excesso de cards;
- rounded corners arbitrários;
- animações desnecessárias.

### 20.3 Design Tokens

Nunca adicionar hex diretamente em componentes se já existir token adequado.

Se um novo papel de cor for necessário:

1. verificar se um token semântico existente resolve;
2. se não resolver, criar token semanticamente nomeado;
3. evitar nomear tokens pela página/componente.

Ruim:

```css
--hero-orange
```

Bom:

```css
--action
```

### 20.4 Conteúdo

Não hardcodar texto traduzível dentro de componentes quando a informação pertence à camada de conteúdo/i18n.

### 20.5 Motion

Antes de adicionar GSAP, perguntar:

> CSS ou Motion resolvem isso de forma simples?

GSAP deve ser usado apenas se a resposta for não.

### 20.6 Reutilização

Não criar abstrações “porque talvez sejam úteis no futuro”.

Promover componentes somente quando existir reutilização real.

### 20.7 Alterações relevantes

Se uma mudança introduzir uma decisão arquitetural duradoura, adicionar registro na seção **Decision Log**.

---

## 21. Decision Log

Registrar decisões relevantes.

Formato:

```text
### DEC-XXX — Título

Date:
Status:

Context:
...

Decision:
...

Consequences:
...
```

---

### DEC-001 — Next.js como framework principal

**Status:** Accepted

**Decision:**

Utilizar Next.js + React + TypeScript.

**Reason:**

- experiência prévia;
- bom suporte a SEO;
- App Router;
- suporte a conteúdo estático e dinâmico;
- integração futura com CMS;
- rotas internacionalizadas.

---

### DEC-002 — Conteúdo versionado no repositório

**Status:** Accepted

**Decision:**

Manter conteúdo inicialmente no Git através de JSON, TypeScript e MDX.

**Evolução:** DEC-013 registra os formatos efetivamente adotados: JSON, TypeScript e Markdown comum para artigos.

**Reason:**

- versionamento;
- histórico;
- diffs claros;
- baixo overhead;
- independência de CMS.

---

### DEC-003 — Payload CMS não será requisito inicial

**Status:** Accepted

Payload só será integrado quando houver benefício claro.

---

### DEC-004 — Separar primitive e semantic design tokens

**Status:** Accepted

Componentes devem consumir tokens semânticos.

---

### DEC-005 — Rust + Olive como accents

**Status:** Accepted

Semântica:

```text
Rust → action / human / brand
Olive → system / technical / process
```

---

### DEC-006 — Motion progressivo

**Status:** Accepted

Prioridade:

```text
CSS → Motion → GSAP
```

---

### DEC-007 — Rotas de idioma sem biblioteca adicional

**Date:** 2026-10-16

**Status:** Accepted

**Decision:**

Usar o segmento `[locale]` do App Router para `/pt` e `/en`, com redirecionamento de `/` para `/pt`. Manter labels em JSON e conteúdo estruturado em TypeScript por idioma. Adicionar uma biblioteca de i18n somente se surgir uma necessidade que a estrutura atual não resolva.

**Evolução:** `/es` foi adicionado posteriormente, preservando o mesmo mecanismo. Ver DEC-013.

---

### DEC-008 — Tema inicial com CSS Variables

**Date:** 2026-10-16

**Status:** Accepted

**Decision:**

Usar tokens semânticos em CSS e `data-theme` no elemento `html`, persistido em `localStorage`. O controle de tema e a troca de idioma são componentes cliente isolados. A tipografia final permanece em aberto; a base usava fontes de sistema temporariamente; DEC-012 registra a transição para fontes locais.

---

### DEC-009 — Transpor as quatro páginas com composição reutilizável

**Date:** 2026-11-21

**Status:** Accepted

**Context:** `Wireframe/` passou a conter Home, Work, About e Writing. A base tinha apenas a Home parcial e páginas internas provisórias.

**Decision:** Manter o Next.js, React, TypeScript, CSS Modules e i18n existentes. Compor páginas no App Router, centralizar o shell e promover apresentações de projetos, textos, experiência, mídia e contato para componentes reutilizados. Filtros e abas ficam em features próprias.

**Consequences:** O layout pode evoluir sem duplicar lógica de domínio. Os componentes locais da Home continuam locais. Nenhuma dependência adicional, incluindo shadcn/ui, foi necessária nesta etapa.

---

### DEC-010 — Separar prévia de publicação

**Date:** 2026-11-21

**Status:** Accepted

**Decision:** Os exemplos do wireframe são rascunhos com aviso visível e sem links de detalhe. Metadados independentes de idioma ficam separados das traduções, associadas por IDs estáveis. O contrato exige `href` para conteúdo publicado; artigos publicados também exigem data e tempo de leitura.

**Consequences:** É possível revisar a composição completa sem apresentar exemplos como entregas verificadas. As rotas de detalhe e o processador de MDX continuam pendentes. Contatos, currículo e retrato permanecem opcionais até receber dados reais.

**Evolução:** os detalhes de projetos e artigos, contatos, currículo e retrato foram implementados/cadastrados depois. MDX deixou de ser requisito para o conteúdo atual. Ver DEC-013.

---

### DEC-011 — Tema e paleta como preferências globais

**Date:** 2026-11-21

**Status:** Accepted; complementa DEC-008.

**Decision:** Usar `data-theme` e `data-palette` no `html`, com Unix-like escuro como padrão inicial. Manter Clássica e Editorial+ disponíveis para explorar a direção visual. Persistir as escolhas em `localStorage`, sincronizar controles com `useSyncExternalStore` e inicializar por `next/script` com `beforeInteractive` no root layout.

**Consequences:** Cabeçalho, rodapé e abas do navegador refletem a mesma preferência. A troca de idioma preserva o caminho e navega para um novo documento, inicializando idioma e scripts juntos; a navegação interna continua com `next/link`. Storage bloqueado não impede a interação. As paletas compartilham papéis semânticos; sua permanência na versão pública ainda pode ser revista.

---

### DEC-012 — Fontes locais e documentação por responsabilidade

**Date:** 2026-11-21

**Status:** Accepted

**Decision:** Incluir Schibsted Grotesk e JetBrains Mono em WOFF2 latino com licenças SIL OFL, carregadas por `next/font/local`. Separar a documentação atual em arquitetura, sistema de design, changelog e roadmap, mantendo este contexto como visão de produto e Decision Log.

**Consequences:** O build e as visitas não dependem do serviço de fontes do Google. A tipografia pode ser substituída centralmente. Mudanças de design devem atualizar os documentos afetados e registrar seu motivo; a primeira transposição não é aprovação final do design.

---

### DEC-013 — Três idiomas e detalhes com formatos próprios

**Date:** 2026-12-02

**Status:** Accepted; atualiza DEC-002, DEC-007 e DEC-010.

**Context:** O projeto passou a oferecer cases e artigos reais em português, inglês e espanhol. Cases têm mídia, recursos e seções estruturadas; artigos precisam de autoria simples em Markdown.

**Decision:** Manter `/pt`, `/en` e `/es` no segmento `[locale]`. Guardar metadados e detalhes dos sete projetos em TypeScript tipado por idioma. Guardar artigos em Markdown comum com frontmatter YAML, renderizados no servidor com `react-markdown` e GFM. Publicar artigos por idioma; calcular tempo de leitura do corpo. A Home apresenta quatro projetos e até dois artigos recentes, sem processo e capacidades na composição atual.

**Consequences:** MDX não é necessário para os formatos atuais. Cases publicados indicam páginas locais, sem afirmar que cada sistema descrito foi concluído ou implantado. Artigos em rascunho e traduções ausentes não entram nas listagens ou nas rotas de leitura. Mudanças de conteúdo devem seguir os guias em `src/content/`.

---

### DEC-014 — Simplificar a navegação principal

**Date:** 2026-12-09

**Status:** Accepted; ajusta a apresentação de DEC-011.

**Context:** Os controles de paleta, tema, três bandeiras e contato competiam com a navegação. A compactação por scroll escondia o idioma e o tema no desktop.

**Decision:** Manter links de navegação com estado ativo por sublinhado, contato em link de texto, tema compacto e idioma em um menu textual no cabeçalho. Até 960px, apresentar os links e o contato em um menu hambúrguer; tema e idioma continuam visíveis. Manter a paleta e os três links de idioma no rodapé. Remover a compactação que ocultava controles ao rolar.

**Consequences:** O cabeçalho preserva acesso às preferências em todas as larguras. A troca de idioma continua carregando um novo documento e preservando a rota atual.

---

### DEC-015 — Redimensionar o cabeçalho ao rolar

**Date:** 2026-12-09

**Status:** Accepted; complementa DEC-014 e DEC-006.

**Context:** A referência Resizable Navbar da Aceternity usa um limiar de rolagem para reduzir a largura. O portfólio já tinha uma compactação que escondia controles e foi removida em DEC-014.

**Decision:** Após 100px de rolagem, reduzir a largura do cabeçalho com transição em CSS e aplicar sombra e desfoque discretos. Manter links, tema, idioma e contato visíveis conforme a largura da tela; conservar o menu móvel aberto em largura integral. Usar um pequeno limite cliente para observar o scroll, sem adicionar Motion, Tailwind ou a implementação visual da biblioteca.

**Consequences:** O comportamento funciona com os tokens e as paletas existentes. Em telas muito estreitas, a largura não diminui para evitar compressão dos controles. A preferência por movimento reduzido elimina a transição.

---

### DEC-016 — Migrar estilos para Tailwind CSS v4 e shadcn/ui

**Date:** 2026-12-11

**Status:** Accepted; atualiza DEC-009 e a implementação de DEC-015.

**Context:** Os 17 CSS Modules fragmentavam a manutenção visual. A migração permite reutilizar utilitários e adicionar primitivas shadcn/ui sem substituir as paletas ou o conteúdo do portfólio.

**Decision:** Usar Tailwind CSS v4 com PostCSS e mapear os tokens semânticos existentes em `@theme inline`. Manter classes utilitárias nos componentes; usar CSS na camada `components` para a hero, navbar e prosa, onde há seletores ou animações específicos. Configurar a CLI shadcn/ui em `components.json` e adotar sua primitiva `Button` nos links de ação, filtros, abas, tema e galeria. Remover todos os CSS Modules.

**Consequences:** As três paletas e os temas continuam definidos por variáveis CSS. Novos controles podem usar os componentes locais de `src/components/ui`. A transição de expansão e contração da navbar permanece como pendência visual para revisão posterior.

**Evolução:** DEC-017 registra a integração do Motion na navbar e a resolução dessa pendência.

---

### DEC-017 — Animar a largura efetiva da navbar com Motion

**Date:** 2026-12-11

**Status:** Accepted; atualiza DEC-015 e DEC-016.

**Context:** A regra CSS de largura compacta aplicava o valor final imediatamente e anulava a animação de contração. A expansão animava, mas o comportamento era assimétrico. O componente de referência da Aceternity foi disponibilizado em `src/components/ui`.

**Decision:** Adaptar `ResizableNavbar` para observar o limiar de 100px e animar a largura calculada em pixels com spring do Motion. Preservar o conteúdo, os tokens, as rotas, o menu móvel e a altura do cabeçalho. Usar CSS para superfícies e espaçamento e desativar a animação quando houver preferência por movimento reduzido. O menu móvel aberto ocupa a largura disponível.

**Consequences:** Contração e expansão mostram valores intermediários em desktop e mobile acima de 400px. A largura permanece estável em telas muito estreitas. O componente de demonstração não adiciona logo, cores ou controles genéricos ao portfólio.

**Evolução:** A prévia em desenvolvimento permite a animação da navbar mesmo quando o dispositivo informa movimento reduzido, para que o efeito possa ser avaliado localmente. A versão de produção respeita a preferência do dispositivo.

---

### DEC-018 — Adotar Animate UI no tema e na navegação de páginas

**Date:** 2026-12-11

**Status:** Accepted; complementa DEC-011 e DEC-017.

**Context:** O portfólio já possuía tema persistido e navegação entre páginas no App Router. Os componentes `ThemeTogglerButton` e `PageTransition` foram instalados para acrescentar feedback visual sem alterar o modelo de aparência ou as rotas.

**Decision:** Conectar `ThemeTogglerButton` a `setAppearance` com os modos claro e escuro e manter o controle tanto no cabeçalho quanto no rodapé. Envolver apenas o conteúdo variável da rota em `PageTransition` com efeito `fade`, mantendo cabeçalho, contato e rodapé estáveis. A troca de idioma continua com navegação de documento.

**Consequences:** O tema mantém persistência e sincronização entre controles, com troca animada de ícone. Navegações internas compatíveis com View Transitions recebem um fade curto; sem suporte do navegador, a troca de página continua funcional. Movimento reduzido simplifica os efeitos.

---

## 22. Roadmap Técnico

O detalhamento e os critérios de lançamento estão em [ROADMAP.md](ROADMAP.md). Este quadro resume a implementação atual; marcações históricas da transposição inicial estão no changelog.

### Fase 1 — Foundation

- [x] Criar projeto Next.js;
- [x] Configurar TypeScript strict;
- [x] Criar estrutura de diretórios;
- [x] Configurar aliases;
- [x] Criar reset/global styles;
- [x] Criar tokens;
- [x] Configurar temas light/dark;
- [x] Criar configuração de idiomas;
- [x] Criar estrutura base de conteúdo.

### Fase 2 — Layout

- [x] Cabeçalho, rodapé e container compartilhados;
- [x] Botões, links, filtros e composição responsiva;
- [x] Tokens de tipografia e fontes locais.

### Fase 3 — Home

- [x] Hero;
- [x] Interactive Signature implementada, mas fora da Home atual;
- [x] Selected Work;
- [x] Experience;
- [x] Capabilities implementada, mas fora da Home atual;
- [x] Stack nos dados dos projetos e cases;
- [x] Recent Writing;
- [x] CTA.

### Fase 4 — Work

- [x] `/work`;
- [x] project previews;
- [x] project metadata;
- [x] sete cases em `[slug]`, nos três idiomas;
- [x] conteúdo de case em TypeScript tipado;
- [x] galeria opcional de imagem/vídeo;
- [x] layout de case com recursos e narrativa.

### Fase 5 — Writing

- [x] `/writing`;
- [x] primeiro artigo marcado como publicado nos três idiomas;
- [x] leitura em `[slug]`;
- [x] frontmatter YAML validado;
- [x] Markdown e GFM renderizados no servidor;
- [x] tempo de leitura calculado;
- [ ] avaliar destaque de sintaxe se houver necessidade editorial.

### Fase 6 — Motion

- [x] CSS microinteractions;
- [x] Motion primitives na navbar;
- [ ] Hero reveal;
- [x] Interactive Signature;
- [x] Project previews;
- [x] Page transitions;
- [ ] avaliar necessidade real de GSAP.

### Fase 7 — Quality

- [x] navegação por teclado nos controles existentes;
- [x] preferência por movimento reduzido;
- [ ] auditoria de acessibilidade com leitor de tela e contraste;
- [ ] QA visual com conteúdo final e dispositivos reais;
- [ ] Lighthouse;
- [x] metadata;
- [ ] OpenGraph;
- [ ] sitemap;
- [ ] robots;
- [ ] hreflang;
- [ ] analytics.

---

## 23. Status Atual

### Produto

- [x] Objetivo definido;
- [x] públicos principais definidos;
- [x] estrutura da Home definida;
- [x] direção visual definida;
- [x] estratégia de cores definida;
- [x] abordagem de conteúdo definida;
- [x] arquitetura inicial definida.

### Design

- [x] wireframe inicial;
- [x] wireframe refinado;
- [x] direção high-fidelity inicial;
- [ ] revisão de acessibilidade/contraste;
- [x] layouts mobile implementados; QA em dispositivos reais pendente;
- [x] layouts tablet implementados;
- [x] páginas internas de listagem, sete cases e rota de artigos;

### Código

- [x] projeto iniciado;
- [x] foundation;
- [x] tokens;
- [x] i18n inicial;
- [x] estrutura base de conteúdo;
- [x] componentes;
- [x] páginas;
- [x] motion inicial em CSS;
- [x] suporte a português, inglês e espanhol;
- [x] conteúdo de projetos e artigos com rotas de detalhe;

---

## 24. Próximas Decisões

Ainda precisam ser definidas:

- [x] Next.js 16.4.6 instalado em 2026-12-02;
- [x] estratégia inicial de i18n: segmento `[locale]` sem biblioteca adicional;
- [x] Markdown comum para artigos e TypeScript para cases; MDX fora do escopo atual;
- [ ] tipografia final;
- [ ] estratégia de icons;
- [x] mecanismo de theme switching;
- [ ] deploy/domain;
- [ ] analytics;
- [ ] syntax highlighting;
- [ ] OpenGraph generation;
- [ ] necessidade futura de CMS.
- [ ] verificar advisories aplicáveis e alinhar `eslint-config-next` antes do lançamento.

---

## 25. Prompt Base para Agentes de IA

Ao iniciar uma tarefa neste projeto, usar como premissa:

> Você está trabalhando no Portfolio V2 de Rafael Santos, um portfólio profissional em Next.js + TypeScript voltado tanto a recrutadores quanto a possíveis clientes.
>
> O projeto prioriza clareza, arquitetura limpa, conteúdo versionado, internacionalização, design editorial/Unix-like e motion discreto.
>
> Antes de implementar qualquer alteração:
>
> 1. respeite a estrutura descrita neste documento;
> 2. reutilize componentes existentes quando fizer sentido;
> 3. evite abstração antecipada;
> 4. utilize design tokens semânticos;
> 5. não hardcode conteúdo traduzível;
> 6. mantenha Server Components por padrão;
> 7. use CSS antes de Motion e Motion antes de GSAP;
> 8. preserve acessibilidade e `prefers-reduced-motion`;
> 9. não transforme o site em estética SaaS;
> 10. documente decisões arquiteturais relevantes no Decision Log.
>
> Caso a solicitação contradiga uma decisão documentada, explique o conflito antes de modificar a arquitetura.

---

## 26. Regra de Manutenção deste Documento

Atualizar este documento quando houver mudança em:

- arquitetura;
- stack;
- design system;
- content model;
- i18n;
- motion strategy;
- rotas;
- convenções;
- dependências importantes;
- decisões de produto.

Não atualizar para:

- pequenos ajustes visuais;
- bugfixes;
- mudanças locais sem impacto arquitetural.

Objetivo:

> Este arquivo deve permitir que uma pessoa ou agente de IA entenda rapidamente **o que está sendo construído, por quê e quais restrições devem ser respeitadas**.
