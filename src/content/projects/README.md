# Conteúdo de projetos

`metadata.ts` contém os dados compartilhados. Os arquivos `pt-BR.ts`, `en-US.ts` e `es-ES.ts` contêm as traduções e o arquivo de experimentos; `index.ts` expõe os getters usados nas prévias do wireframe. Todas as entradas atuais são rascunhos identificados na interface. As categorias e o contrato de publicação estão em `src/features/projects/types.ts` e `src/content/types.ts`.

Um rascunho não aceita `href`. Um projeto publicado exige um destino real. Não altere o status antes de revisar conteúdo, imagens e permissões de divulgação e implementar a página de detalhe ou configurar um destino existente.

Após escolher o processador de MDX, a direção continua sendo `<slug>/meta.ts`, `<slug>/pt-BR.mdx` e `<slug>/en-US.mdx`. O renderizador e as rotas de detalhe ainda não estão implementados. Consulte `docs/ARCHITECTURE.md` e `docs/ROADMAP.md`.
