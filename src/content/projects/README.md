# Conteúdo de projetos

## Organização

- `metadata.ts`: IDs estáveis (usados como slugs), categorias, instituição, stack, capas e destaque.
- `pt-BR.ts`, `en-US.ts`, `es-ES.ts`: títulos, resumos, participação e texto alternativo das capas.
- `details/{idioma}.ts`: seções, recursos e galeria de cada case, tipados por `ProjectCaseTranslations`.
- `details/labels.ts`: rótulos da interface das páginas e da galeria.
- `index.ts`: cards com links para `/[locale]/work/[slug]`.
- `details/index.ts`: resolução do case e tratamento de slug desconhecido.

Todos os sete projetos têm uma página nos três idiomas. O status `published` indica a existência do case local, não um deploy em produção ou a conclusão de todas as funcionalidades do projeto descrito. Os textos distinguem planejamento e entrega conforme as referências fornecidas. Artigos mantêm seu próprio ciclo de publicação.

## Hierarquia da página

Título e participação → mídia → stack e links → descrição → seções do case → retorno aos projetos.

`ProjectDetail` compõe `ProjectMediaGallery`, `ProjectResources` e `ProjectStory`. Somente a galeria usa JavaScript de cliente. O restante é renderizado no servidor. Os componentes usam Tailwind e os tokens existentes; os controles da galeria usam `Button` do shadcn/ui.

## Editar um case

No arquivo de cada idioma, altere o registro com o mesmo ID de `metadata.ts`. Cada seção aceita `id`, `title`, `paragraphs` e/ou `items`. Mantenha IDs de seções únicos e estáveis. Inclua decisões, aprendizados e resultados em seções adicionais quando houver material.

`links` aceita `{ label, href }` para repositórios, demos ou documentos públicos. Não publique documentos internos automaticamente. Se não houver links, a interface omite esse bloco.

## Adicionar imagens e vídeos

Sem `media`, a galeria usa a capa do projeto. `media: []` oculta a galeria. Com um item, exibe uma mídia; com dois ou mais, habilita controles, paginação, navegação por teclado e rolagem por toque. Não há reprodução automática. Vídeos são pausados ao sair do slide. A preferência por movimento reduzido é respeitada.

Exemplo de estrutura para adicionar ao registro de um case (substitua pelos arquivos reais em `public/`):

```ts
media: [
  {
    id: "overview",
    type: "image",
    src: "/projects/exemplo/overview.webp",
    alt: "Descrição da interface no idioma da página",
    caption: "Visão geral da aplicação",
    fit: "contain",
  },
  {
    id: "demo",
    type: "video",
    src: "/projects/exemplo/demo.mp4",
    title: "Demonstração do fluxo principal",
    poster: "/projects/exemplo/poster.webp",
    tracks: [
      { src: "/projects/exemplo/pt-BR.vtt", srcLang: "pt-BR", label: "Português" },
    ],
    caption: "Demonstração com dados de exemplo",
  },
],
```

Os vídeos usam o player nativo com controles; adicione legendas WebVTT em `tracks` quando houver fala. Use `caption` para contextualizar imagens e vídeos. As referências atuais fornecem apenas capas: não foram inventados screenshots nem vídeos. O CMS da SMUL não tem mídia fornecida e sua página começa pelas informações do projeto.

## Novo projeto

Adicione o ID em `metadata.ts`, preencha os resumos e os detalhes nos três idiomas. O TypeScript acusa traduções ausentes. A rota e seus parâmetros estáticos são derivados desses IDs, sem criar uma página React por projeto.

Validação: `npm run typecheck`, `npx eslint src` e `npm run build`.

## Fontes do case CMS · SMUL

O resumo e o case foram enriquecidos a partir da documentação local em `/home/rafaels/Developer/smul/SMUL-PayloadCMS/docs/`, especialmente:

- `ESTRUTURA.md`: separação de schemas, apresentação, domínio e integrações.
- `cms/block-catalog.md`: catálogo atual de 14 blocos e evolução editorial.
- `cms/reusable-content.md` e `cms/navigation.md`: configurações globais, relacionamentos e navegação.
- `cms/live-preview.md`, `cms/media-library.md` e `cms/foundation-validation.md`: edição, mídias e validações documentadas.
- `cms/permissions.md`, `cms/content-lifecycle.md` e `cms/audit-logs.md`: autorização, publicação e rastreabilidade.
- `cms/semantic-color-tokens.md` e `cms/known-issues.md`: design system e limites de escopo.

As fontes são contexto de manutenção; não foram copiadas para a área pública. As regras de domínio em preparação não são apresentadas como funcionalidades entregues, nem foram atribuídas métricas de adoção ou de produção.

## Migração do Meu Imóvel Regular

O CMS institucional usa o ID e a rota `smul-cms`; a migração do portal usa `meu-imovel-regular`. São cards e páginas independentes, com links entre os dois no mesmo idioma. O CMS descreve a plataforma editorial e o Meu Imóvel Regular descreve diagnóstico, conversão, importação e validação. Compartilham componentes e base tecnológica, sem repetir as entregas.

Cada projeto tem `imageSrc` independente em `metadata.ts` e pode receber sua própria lista `media` nos arquivos de detalhes por idioma. Os dois ficam sem imagem até o cadastro das mídias reais. A home apresenta os dois profissionais em destaque, seguidos de Leaf.ON e Cozinha.AI.

Fontes adicionais: `/home/rafaels/Developer/smul/Meu-Imovel-Regular/docs/MIR - DOCS/README.md`, `analise-old-wordpress.md` e `relatorio-specs/importacao-completa.md`. O relatório final do lote com Header/Footer registra dez rascunhos e 57 mídias em PostgreSQL temporário; o recorte anterior somente de páginas registrava 54 mídias. Os números são evidência de teste documentada, não métricas de produção. Revisão institucional, conferência visual e publicação continuam pendentes.

A instituição de cada projeto fica no campo `organization` de `metadata.ts`. O nome oficial é compartilhado pelos idiomas; o rótulo é traduzido pela interface. Cards e páginas dos cases consomem o mesmo campo. Projetos acadêmicos estão vinculados à Fatec Zona Leste; CMS e Meu Imóvel Regular estão vinculados à SMUL/PMSP.
