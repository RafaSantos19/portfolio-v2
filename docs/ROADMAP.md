# Roadmap

Atualizado em **2026-12-11**. As quatro páginas principais, sete cases e a leitura de artigos estão implementados em português, inglês e espanhol. A revisão para lançamento público ainda depende das etapas abaixo.

## Implementado

- [x] Home, Projetos, Sobre e Textos em Next.js, nos três idiomas.
- [x] Layout, CTA, apresentações de projetos/textos e experiência reutilizáveis.
- [x] Conteúdo tipado separado da interface.
- [x] Filtros funcionais e abas acessíveis por teclado.
- [x] Tema claro/escuro e três paletas com persistência.
- [x] Fontes do wireframe hospedadas junto à aplicação.
- [x] Adaptações para mobile e preferência por movimento reduzido.
- [x] Documentação de arquitetura, design e evolução.
- [x] Sete cases locais com páginas próprias e mídia opcional.
- [x] Artigos em Markdown com frontmatter, rota de leitura e publicação por idioma.
- [x] Primeiro artigo `reusable-cms` marcado como publicado nos três idiomas para avaliação local.
- [x] Migrar CSS Modules para Tailwind CSS v4 e adotar Button do shadcn/ui nos controles.
- [x] Integrar o alternador de tema e a transição entre páginas do Animate UI.

## Antes de publicar

- [ ] Verificar os avisos de segurança aplicáveis ao Next.js instalado (16.4.6) e alinhar `eslint-config-next`, ainda em 16.4.2.
- [x] Cadastrar email, GitHub e LinkedIn em `src/config/site.ts`; validar os destinos antes do lançamento.
- [x] Adicionar retrato e currículo; confirmar direitos de uso da imagem e versão final do PDF antes do lançamento.
- [ ] Confirmar empresas, cargos, períodos, descrições e formação.
- [x] Substituir os cards sem destino por sete cases com contexto e escopo documentado.
- [ ] Complementar os cases com mídia, demonstrações e resultados verificáveis quando disponíveis.
- [ ] Revisar a biografia, a disponibilidade e a stack profissional.
- [ ] Revisar textos em português, inglês e espanhol, inclusive o artigo publicado para avaliação local.
- [ ] Revisar contraste em todas as combinações de paleta/tema.
- [ ] Testar com leitor de tela e dispositivos móveis reais.
- [ ] Definir domínio e ambiente de deploy. A preferência documentada continua sendo Vercel.

## Conteúdo longo

- [x] Implementar Markdown comum com `react-markdown`, GFM e frontmatter YAML; MDX permanece fora do escopo atual.
- [x] Implementar `/[locale]/work/[slug]` com conteúdo tipado nos três idiomas, mídia, stack, links e seções reutilizáveis.
- [x] Implementar `/[locale]/writing/[slug]` com conteúdo `.md`, metadados validados e rascunhos privados.
- [x] Definir metadados dos artigos e validar slugs, datas e disponibilidade por idioma.
- [x] Implementar layout de case com galeria opcional, stack, links, descrição e seções editoriais configuráveis.
- [x] Calcular tempo estimado de leitura a partir do corpo Markdown.
- [ ] Aprovar editorialmente e implantar o primeiro artigo no ambiente público. O arquivo já está marcado como `published` nos três idiomas.
- [x] Ordenação por data e agrupamento por ano dos artigos publicados.
- [x] Exibir estado vazio na coleção de artigos e retornar 404 para detalhes inexistentes, rascunhos e traduções não publicadas.

## Evolução visual

- [ ] Revisar proporções, densidade, hierarquia e recortes com as imagens reais.
- [ ] Decidir se as três paletas continuam disponíveis na versão pública.
- [ ] Confirmar a tipografia final e a escolha do tema inicial.
- [ ] Avaliar se capacidades e princípios precisam de destinos próprios.
- [ ] Adicionar animações somente quando ajudarem a explicar, orientar ou dar feedback.
- [x] Revisitar a transição de expansão e contração da navbar após a migração de estilos.

## SEO e observabilidade

- [ ] Configurar URL canônica e `hreflang` após definir o domínio.
- [ ] Adicionar sitemap, robots e OpenGraph com URLs reais.
- [ ] Fazer auditoria de desempenho/Lighthouse com conteúdo final.
- [ ] Definir se analytics é necessário e qual política de privacidade se aplica.

## Critério para considerar uma entrega pronta

Conteúdo revisado, links com destino real, tipagem e build sem erros, navegação pelas quatro páginas principais dos três idiomas e pelos detalhes publicados, filtros/abas funcionando, preferências persistentes, ausência de erros de hidratação e revisão nas larguras principais. Atualize `CHANGELOG.md` com as verificações efetivamente realizadas e suas limitações.
