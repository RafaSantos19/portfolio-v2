# Conteúdo por idioma

Os componentes consomem objetos TypeScript para conteúdo editorial e JSON para textos compartilhados da interface. As rotas usam `pt`, `en` e `es`; os arquivos correspondentes são `pt-BR`, `en-US` e `es-ES`.

## Onde editar

| Conteúdo | Arquivos |
| --- | --- |
| Início e chamada de contato | `pages/home/{idioma}.ts` |
| Sobre, experiência e informações atuais | `pages/about/{idioma}.ts` |
| Introduções das páginas de projetos e textos | `pages/collections/{idioma}.ts` |
| Títulos, descrições, atuação e arquivo de projetos | `projects/{idioma}.ts` |
| Títulos e descrições dos artigos | `writing/{idioma}.ts` |
| IDs, categorias e dados independentes de idioma | `projects/metadata.ts` e `writing/metadata.ts` |
| Navegação, botões, filtros e acessibilidade | `../i18n/messages/{idioma}.json` |

Cada arquivo de idioma contém um objeto com o mesmo contrato. Os tipos ficam no `types.ts` da respectiva pasta (para as introduções, em `pages/types.ts`). `LocalizedContent<T>` exige que os três idiomas estejam registrados nos índices. Os arquivos JSON também têm sua estrutura validada por TypeScript em `i18n/messages.ts`.

Os arquivos editoriais `es-ES.ts` começam com uma cópia provisória do inglês e um `TODO` para substituição. São objetos independentes: editar inglês não altera espanhol. Os textos compartilhados da interface em espanhol já têm uma base traduzida.

## Como consumir

```tsx
import { getHomeContent } from "@/content/pages/home";
import { getAboutContent } from "@/content/pages/about";
import { getCollectionContent } from "@/content/pages/collections";
import { getProjects, getProjectArchive } from "@/content/projects";
import { getArticles } from "@/content/writing";
import { getMessages } from "@/i18n/messages";

const home = getHomeContent("pt");
const about = getAboutContent("en");
const workIntro = getCollectionContent("es", "work");
const writingIntro = getCollectionContent("es", "writing");
const projects = getProjects("pt");
const archive = getProjectArchive("pt");
const articles = getArticles("en");
const messages = getMessages("es");

// Exemplo no componente:
<h1>{home.headline}</h1>;
```

Para adicionar um projeto ou artigo, cadastre seu ID em `metadata.ts` e preencha o mesmo ID nos três arquivos de idioma. O TypeScript aponta traduções ausentes ou IDs desconhecidos. Os getters continuam retornando rascunhos; o modelo de publicação e as rotas de detalhe devem ser tratados quando o conteúdo real estiver pronto.

Para criar novos campos, atualize o contrato e os três objetos. Para adicionar idiomas, registre-os em `src/config/site.ts`, descreva-os em `src/i18n/config.ts` e complete os dicionários e índices. O seletor percorre os idiomas na ordem configurada, mantendo a página atual.

Valide alterações com `npm run typecheck` e `npm run lint`.
