# Arquitetura

Atualizado em **2026-12-11**. Estado: quatro páginas principais, sete cases e leitura de artigos nos três idiomas; conteúdo e design em evolução.

## Base e rotas

A base usa Next.js 16.4.6 instalado, React 19.3, TypeScript strict, App Router, Tailwind CSS v4, componentes shadcn/ui locais e Animate UI para interações pontuais. Os artigos usam `react-markdown`, `remark-gfm` e `yaml`.

`src/styles/globals.css` carrega Tailwind pelo PostCSS, mapeia os tokens semânticos para o tema e importa CSS específico para a hero, navbar e corpo dos artigos na camada `components`. Os demais componentes usam classes Tailwind. Não há CSS Modules. `components.json` configura a CLI shadcn/ui; `src/components/ui/button.tsx` contém a primitiva Button e variantes do portfólio. `src/lib/utils.ts` fornece `cn` para compor classes.

`src/app/[locale]/layout.tsx` valida o idioma, declara metadados, carrega as fontes locais e inicializa a aparência. `generateStaticParams` cobre `/pt`, `/en` e `/es`; `/` redireciona para `/pt` em `next.config.ts`.

A troca de idioma preserva o caminho e usa navegação de documento para reinicializar o idioma e os scripts do root layout em conjunto. A navegação entre páginas do mesmo idioma usa `next/link`.

O layout `(site)` monta cabeçalho, um único `main`, conteúdo da página, contato e rodapé. `PageTransition` envolve apenas o conteúdo da rota com efeito `fade`; cabeçalho, contato e rodapé ficam estáveis durante a navegação. Cada página compõe as seções necessárias.

`/[locale]/work/[slug]` apresenta os sete cases em cada idioma a partir de conteúdo TypeScript tipado. `/[locale]/writing/[slug]` lê artigos Markdown publicados; no momento, `reusable-cms` está publicado nos três idiomas. Slugs desconhecidos e artigos não publicados retornam 404.

## Responsabilidades

| Camada | Responsabilidade | Exemplos |
| --- | --- | --- |
| `app` | Rotas, metadados e composição | Home, Work, About, Writing |
| `components/ui` | Controles sem conteúdo de negócio | `Button`, `ButtonLink`, `FilterChips` |
| `components/layout` | Estrutura e preferências globais | `PageContainer`, `SiteHeader`, `SiteFooter` |
| `components/shared` | Composições usadas por várias páginas | `SectionHeading`, `PageIntro`, `MediaFrame`, `PrincipleList`, `ContactCta`, `SocialLinks` |
| `features/projects` | Apresentação, filtragem e detalhe dos projetos | `ProjectCard`, `ProjectGrid`, `ProjectCollection`, `ProjectDetail` |
| `features/writing` | Listagem, filtros e leitura dos artigos | `ArticleList`, `ArticleCollection`, `ArticleDetail` |
| `features/experience` | Histórico e alternância trabalho/formação | `ExperienceSection`, `ExperienceTabs` |
| `content` | Conteúdo tipado e traduções editoriais | `getHomeContent`, `getAboutContent`, `getProjects`, `getArticles` |
| `i18n` | Idiomas, URLs e mensagens curtas | `localePath`, `getMessages` |
| `styles` | Tokens, reset e fontes | cores semânticas, espaçamento, tipografia |
| `config` | Dados globais e navegação | `siteConfig`, `navigation` |

Hero, assinatura de processo e capacidades continuam locais à Home. A composição atual renderiza apenas o Hero; assinatura de processo e capacidades permanecem disponíveis no código. Um componente só deve ser promovido a compartilhado quando existir reutilização ou responsabilidade independente clara.

## Correspondência com o wireframe

| Fonte | Implementação |
| --- | --- |
| `Main.dc.html` | Referência inicial; a Home atual usa Hero + ProjectGrid + ExperienceSection + ArticleList |
| `Work.dc.html` | PageIntro + ProjectCollection + ProjectArchive |
| `About.dc.html` | Apresentação com MediaFrame + PrincipleList + ExperienceSection + seção atual |
| `Writing.dc.html` | PageIntro + ArticleCollection, com ArticleList reutilizada na Home |
| Navegação, CTA e rodapé repetidos | Layout compartilhado |
| `shared.css` e estilos inline | Tokens semânticos, Tailwind e CSS de animação/prosa |
| Inputs ocultos de tema/paleta | Controles React e atributos no `html` |
| Runtime `_runtime/` | Substituído pelo Next.js/React instalado; não é importado |

## Server e Client Components

Páginas, layouts e seções estáticas são Server Components. Os limites cliente são os controles de aparência/idioma, navegação ativa, `ResizableNavbar`, filtros e abas de experiência. `ResizableNavbar` observa o limiar de 100px e anima a largura efetiva com Motion; o conteúdo e as rotas do cabeçalho continuam compostos no servidor.

A coleção de projetos e a coleção de textos recebem dados serializáveis do servidor e filtram em memória. Seus componentes de apresentação entram no bundle cliente somente quando importados por essas coleções. Na Home, as mesmas apresentações são renderizadas pelo servidor.

`ExperienceSection` envia painéis já compostos no servidor para `ExperienceTabs` por props. A aba cuida apenas de seleção, visibilidade e teclado. Nas páginas de case, a galeria interativa é cliente; conteúdo, recursos e narrativa são renderizados no servidor. A página de artigo renderiza Markdown no servidor.

## Conteúdo e publicação

- JSON guarda labels e mensagens da interface; IDs e caminhos de navegação ficam em TypeScript.
- TypeScript guarda os textos estruturados e os dados das páginas.
- `src/content/projects/metadata.ts` guarda IDs, categorias, instituição, stack e capas. Traduções e cases ficam em arquivos TypeScript por idioma.
- Os sete projetos possuem rotas locais de case; `published` indica a existência dessa página, não a conclusão ou o deploy dos sistemas descritos.
- Artigos ficam em `src/content/writing/articles/{slug}/{idioma}.md`. O frontmatter define título, descrição, categorias, status e data de publicação. O tempo de leitura é calculado a partir do corpo.
- O repositório de artigos filtra publicações por idioma e data. Rascunhos e traduções ausentes não entram na listagem nem na rota de leitura.
- O arquivo de experimentos está vazio até haver conteúdo real. Datas e descrições de experiência devem passar por revisão editorial antes do deploy.

Para publicar ou alterar conteúdo, siga os guias de [projetos](../src/content/projects/README.md) e [artigos](../src/content/writing/README.md). Cases e artigos têm fluxos de publicação independentes.

## Aparência

`src/lib/appearance.ts` concentra validação, leitura, escrita e assinatura de mudanças. Tema e paleta são aplicados ao `html`, com persistência em `localStorage`. Um script `beforeInteractive` restaura a preferência antes da hidratação. A indisponibilidade de storage não impede os controles de funcionar.

Cabeçalho e rodapé usam `useSyncExternalStore` e refletem a mesma seleção. Eventos `storage` mantêm abas do navegador sincronizadas. `suppressHydrationWarning` é restrito ao `html`, onde o script pode alterar atributos antes da hidratação.

`ThemeSwitch` usa `ThemeTogglerButton` do Animate UI para animar o ícone. Ele recebe o tema atual e chama `setAppearance`, mantendo os modos claro/escuro, as três paletas e a persistência existentes.

## Como alterar

| Necessidade | Local principal |
| --- | --- |
| Texto da Home | `src/content/pages/home/{pt-BR,en-US,es-ES}.ts` |
| Biografia, experiência e informações atuais | `src/content/pages/about/{pt-BR,en-US,es-ES}.ts` |
| Abertura de Projetos/Textos | `src/content/pages/collections/{pt-BR,en-US,es-ES}.ts` |
| Projetos e experimentos | `src/content/projects/metadata.ts` e arquivos por idioma; detalhes em `details/` |
| Artigos | `src/content/writing/articles/{slug}/{idioma}.md` |
| Labels, filtros e mensagens | `src/i18n/messages/{pt-BR,en-US,es-ES}.json` |
| Links, retrato, currículo e stack | `src/config/site.ts` |
| Paletas e cores | `src/styles/tokens/colors.css` |
| Composição de uma página | Seu `page.tsx` e componentes locais |
| Aparência de um componente | Classes Tailwind no TSX; CSS na camada `components` para seletores e animações específicos |

Imagens locais podem ser colocadas em `public/images/` e referenciadas por `{ src: "/images/arquivo.webp", alt: "Descrição objetiva" }`. `MediaFrame` usa `next/image` e exibe uma reserva pontilhada quando não há imagem. URLs externas exigem `images.remotePatterns` em `next.config.ts`.

## Verificação

Execute `npm test`, `npm run lint`, `npm run typecheck` e `npm run build`. Verifique as quatro páginas principais por idioma, os cases e artigos publicados, filtros, abas com teclado, persistência e sincronização de aparência, troca de idioma e larguras de 320px até desktop. Consulte o changelog para evidências da última entrega e o roadmap para verificações ainda pendentes.
