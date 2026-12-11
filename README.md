# Portfolio V2

Portfólio profissional de Rafael Santos em **Next.js 16, React 19 e TypeScript**. A base visual veio das quatro páginas em [`Wireframe/`](Wireframe/), mas a composição e o conteúdo evoluíram desde a transposição inicial. O site atende recrutadores, equipes técnicas e possíveis clientes.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. A raiz redireciona para `/pt`. Os caminhos de página usam os prefixos `/pt`, `/en` e `/es`:

| Página | Caminho após o prefixo |
| --- | --- |
| Início | `/` |
| Projetos | `/work` |
| Case | `/work/[slug]` |
| Sobre | `/about` |
| Textos | `/writing` |
| Artigo | `/writing/[slug]` |

```bash
npm test
npm run lint
npm run typecheck
npm run build
npm start
```

O build usa Server Components e gera as páginas de listagem e os detalhes publicados nos três idiomas.

## Estado atual

- Home com apresentação, quatro projetos em destaque, experiência e até dois artigos recentes. O processo e as capacidades continuam no código, mas não aparecem na composição atual da Home.
- Listagem de projetos com filtros, sete cases próprios e galeria opcional de imagens ou vídeos. O arquivo de experimentos permanece vazio até haver conteúdo real.
- Página Sobre com biografia, princípios, experiência, formação e informações atuais.
- Listagem de textos com filtros e rota de leitura. O artigo `reusable-cms` está marcado como publicado em português, inglês e espanhol; rascunhos não aparecem publicamente.
- Navegação ativa, troca de idioma, tema claro/escuro e três paletas persistidas.
- Layout responsivo, navegação por teclado, suporte a movimento reduzido e fontes locais Schibsted Grotesk e JetBrains Mono.

Os cases distinguem escopo planejado de entregas documentadas. Nem todos possuem mídia, links externos ou resultados quantitativos. Retrato, currículo, email, GitHub e LinkedIn estão configurados em [`src/config/site.ts`](src/config/site.ts); sua revisão editorial e os testes finais para publicação continuam no [roadmap](docs/ROADMAP.md).

## Organização

```text
src/
├── app/[locale]/(site)/   # Páginas e rotas de detalhe
├── components/            # UI, layout e composições compartilhadas
├── features/              # Projetos, textos e experiência
├── content/               # Conteúdo estruturado, cases e artigos Markdown
├── i18n/                  # Idiomas e mensagens de interface
├── styles/                # Reset, tokens e fontes locais
├── lib/                   # Preferências de aparência
└── config/                # Dados do site e navegação
```

## Documentação

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): responsabilidades, rotas e fluxo de conteúdo.
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md): origem, estado e dependências dos componentes de terceiros.
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md): tokens, paletas, fontes e regras visuais.
- [`src/content/README.md`](src/content/README.md): onde editar conteúdo e traduções; há guias próprios para [cases](src/content/projects/README.md) e [artigos](src/content/writing/README.md).
- [`docs/ROADMAP.md`](docs/ROADMAP.md): pendências para publicação e evolução.
- [`docs/CHANGELOG.md`](docs/CHANGELOG.md): entregas e verificações realizadas.
- [`docs/PORTFOLIO_V2_PROJECT_CONTEXT.md`](docs/PORTFOLIO_V2_PROJECT_CONTEXT.md): objetivos e decisões duradouras.

Atualize o changelog em entregas relevantes e registre decisões duradouras no contexto do projeto. Os HTMLs de `Wireframe/` são a referência original; a aplicação não depende do runtime exportado.
