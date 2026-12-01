# Conteúdo por idioma

Os componentes consomem objetos TypeScript para conteúdo editorial e JSON para textos compartilhados da interface. As rotas usam `pt`, `en` e `es`; os arquivos correspondentes são `pt-BR`, `en-US` e `es-ES`.

## Onde editar

| Conteúdo | Arquivos |
| --- | --- |
| Início e chamada de contato | `pages/home/{idioma}.ts` |
| Sobre, experiência, formação, logos e informações atuais | `pages/about/{idioma}.ts` |
| Introduções das páginas de projetos e textos | `pages/collections/{idioma}.ts` |
| Títulos, descrições, atuação e arquivo de projetos | `projects/{idioma}.ts` |
| Artigos e metadados | `writing/articles/{slug}/{idioma}.md` |
| IDs, categorias e dados independentes de idioma | `projects/metadata.ts` (artigos usam a pasta como slug e o frontmatter como metadados) |
| Navegação, botões, filtros e acessibilidade | `../i18n/messages/{idioma}.json` |

Cada arquivo de idioma contém um objeto com o mesmo contrato. Os tipos ficam no `types.ts` da respectiva pasta (para as introduções, em `pages/types.ts`). `LocalizedContent<T>` exige que os três idiomas estejam registrados nos índices. Os arquivos JSON também têm sua estrutura validada por TypeScript em `i18n/messages.ts`.

O conteúdo está preenchido em português, inglês e espanhol a partir de `references/context/`. Cada idioma mantém um objeto independente. As imagens originais ficam em `public/`; os caminhos compartilhados dos projetos estão em `projects/metadata.ts`, e os textos alternativos estão nos arquivos de idioma. A aba de formação e os logos usam as entradas de `pages/about/{idioma}.ts`.

Os projetos acadêmicos preservam a distinção entre escopo planejado e entrega documentada. Os cases dos projetos têm rotas próprias; o status de publicação do case não representa o estágio de implementação do sistema. O primeiro artigo, `reusable-cms`, está escrito nos três idiomas. O arquivo de projetos extras está vazio até haver conteúdo real.

`public/rafael-santos-curriculo.pdf` é uma versão em português preparada a partir do currículo fornecido, com layout próprio; o PDF de LinkedIn permanece como referência interna. O Cozinha.AI inclui imagem e link para o repositório de backend fornecido na descrição. A capa do Leaf.ON usa `public/leafOn.png`; o CMS da SMUL ainda não possui imagem. A experiência na TransUnião começa em novembro de 2023, conforme confirmação do autor.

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

Para adicionar um projeto, cadastre seu ID em `projects/metadata.ts` e preencha o mesmo ID nos três arquivos de idioma. Para artigos, crie `writing/articles/{slug}/{idioma}.md` conforme `writing/README.md`. O TypeScript aponta traduções ausentes ou IDs desconhecidos. Os projetos retornam links para as páginas de detalhe. Artigos são exibidos conforme o campo `status` do frontmatter Markdown. Consulte `projects/README.md` para editar seções, links e mídia dos cases.

Para criar novos campos, atualize o contrato e os três objetos. Para adicionar idiomas, registre-os em `src/config/site.ts`, descreva-os em `src/i18n/config.ts` e complete os dicionários e índices. O seletor apresenta os idiomas na ordem configurada, com bandeiras locais e indicação do idioma ativo, mantendo a página atual ao trocar. As bandeiras são definidas em `src/i18n/config.ts` e ficam em `public/flags/`.

Valide alterações com `npm run typecheck` e `npm run lint`.
