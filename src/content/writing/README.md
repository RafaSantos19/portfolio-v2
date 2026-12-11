# Artigos em Markdown

## Escrever um artigo

1. Crie uma pasta em `articles/` com um slug estável em minúsculas, sem acentos, separado por hífens.
2. Copie `templates/pt-BR.md` para `articles/seu-slug/pt-BR.md`.
3. Escreva normalmente em Markdown.
4. Para publicar, altere `status` para `published` e adicione `publishedAt: "2026-12-01"` com a data real do artigo.
5. Execute `npm test`, `npm run typecheck` e `npm run build`.

```text
articles/
  seu-slug/
    pt-BR.md
    en-US.md
    es-ES.md
```

A pasta define a URL: `/pt/writing/seu-slug`. Não é necessário cadastrar o artigo em um índice TypeScript nem criar um componente React. Os arquivos podem ser editados no VS Code ou no editor Markdown de sua preferência.

## Cabeçalho YAML

```md
---
title: "Título do artigo"
description: "Resumo para a listagem e os metadados."
categories: [engineering, architecture]
status: draft
---

## Primeira seção

Seu texto começa aqui.
```

- `title` e `description`: textos obrigatórios. Use aspas quando houver dois-pontos ou caracteres especiais.
- `categories`: uma ou mais categorias de `architecture`, `engineering`, `product`.
- `status`: `draft` ou `published`, sempre explícito.
- `publishedAt`: obrigatório para publicação, como `YYYY-MM-DD`. O dia precisa existir no calendário.
- Tempo de leitura: estimativa automática de 200 palavras por minuto, com mínimo de um minuto; não precisa ser cadastrado.

`published` torna o artigo público na próxima compilação/publicação do site; a data é informativa e não agenda a publicação. Um artigo publicado precisa de corpo não vazio. Metadados inválidos geram um erro com o caminho do arquivo para correção.

## Idiomas e rascunhos

Cada idioma é independente: traduções podem ser escritas ou publicadas depois. Não há cópia automática do português nem fallback para outro idioma. Artigos inexistentes, rascunhos e traduções ainda não publicadas respondem com 404. A listagem, a home e os parâmetros estáticos incluem somente publicações do idioma atual.

O artigo `reusable-cms` está preenchido e marcado como `published` nos três idiomas para avaliar a página com conteúdo real. As outras pautas foram removidas pelo autor. Para retirar o artigo da listagem e da rota pública, altere `status` para `draft` no arquivo do idioma correspondente.

O seletor global de idiomas mantém o caminho atual; se a tradução desse artigo ainda não estiver publicada, o destino será 404. Publique as três traduções para permitir a troca direta entre elas. A listagem de cada idioma sempre mostra apenas os artigos disponíveis.

## Markdown suportado

Parágrafos, títulos, listas, tarefas, tabelas, citações, links, notas de rodapé, imagens e blocos de código cercados por três crases. Informe a linguagem após as crases, por exemplo `ts`. O código é apresentado em bloco monoespaçado com rolagem horizontal; não há destaque de sintaxe adicional nesta etapa.

O título principal vem do cabeçalho YAML. Prefira começar o corpo em `##`; se usar `#`, o renderizador o apresenta como `h2` para manter um único `h1` na página.

Coloque imagens em `public/articles/seu-slug/` e referencie pelo caminho público:

```md
![Descrição acessível da imagem](/articles/seu-slug/diagrama.webp)
```

HTML bruto e JSX não são executados. Links usam a filtragem de protocolos padrão do renderizador. Sintaxe específica de ferramentas de notas, como `[[wikilinks]]`, não é convertida automaticamente. Este fluxo usa Markdown comum, não MDX.

## Componentes e responsabilidades

- `parser.ts`: separa o frontmatter, lê YAML, valida metadados e estima leitura.
- `repository.ts`: descobre arquivos, resolve idioma/slug, filtra publicações e ordena por data; não depende do Next e pode ser testado com diretórios temporários.
- `index.ts`: ponto de entrada exclusivo do servidor, apontando para `articles/`.
- `features/writing/components/detail/markdown-content.tsx`: renderização Markdown/GFM e adaptações de elementos.
- `features/writing/components/detail/article-detail.tsx`: cabeçalho, data, resumo, corpo e navegação.
- `features/writing/components/detail/article-prose.css`: estilos do Markdown na camada `components`, usando os tokens do site.
- `app/[locale]/(site)/writing/[slug]/page.tsx`: rota, metadados e geração estática das publicações.

`react-markdown` e `remark-gfm` renderizam o conteúdo; `yaml` lê o cabeçalho. Nenhum conteúdo Markdown é enviado como fonte para executar JavaScript no cliente.

A implantação precisa manter os arquivos `.md` no build/servidor; o Next rastreia a leitura do diretório para empacotamento. Para publicar novos arquivos em produção, gere e implante uma nova versão do site.
