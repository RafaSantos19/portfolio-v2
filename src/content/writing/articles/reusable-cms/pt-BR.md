---
title: "Construindo uma arquitetura de CMS reutilizável"
description: "Como organizei uma base editorial com Next.js e Payload CMS, separando conteúdo, apresentação e regras de acesso para permitir evolução."
categories: [architecture, engineering]
status: published
publishedAt: "2026-12-01"
---

Um CMS institucional precisa atender a duas rotinas diferentes. A equipe editorial quer atualizar informações sem depender de uma alteração no código. Quem desenvolve precisa manter as páginas consistentes e conseguir evoluir a aplicação sem quebrar o conteúdo já cadastrado.

Durante o desenvolvimento da base de CMS da SMUL, trabalhei nessa fronteira com Next.js e Payload CMS. A proposta era criar uma estrutura reutilizável para páginas institucionais, com liberdade de composição e limites claros de manutenção.

Neste artigo, explico algumas decisões dessa base e como elas se conectam à migração do portal Meu Imóvel Regular.

## Separar conteúdo, apresentação e domínio

Uma página pode conter orientações, documentos, imagens e chamadas para serviços. Esses elementos têm necessidades editoriais, mas não precisam carregar as regras de negócio dos serviços que descrevem.

Por isso, a organização distingue responsabilidades:

| Camada | Responsabilidade |
| --- | --- |
| Schemas do CMS | Definir os campos que podem ser editados |
| Componentes | Apresentar os dados de cada bloco |
| Domínio | Concentrar regras de negócio puras |
| Integrações | Conectar autenticação, dados e serviços externos |
| Rotas | Compor o fluxo de leitura e apresentação |

No projeto, os schemas dos blocos ficam em `src/blocks/*/config.ts`, enquanto seus componentes de apresentação ficam em `Component.tsx`. Regras de domínio e integrações têm diretórios próprios.

Essa separação ajuda a responder uma pergunta prática: **essa mudança é uma edição de conteúdo ou uma alteração no comportamento do sistema?** Trocar o texto de uma orientação cabe no CMS. Implementar uma regra de elegibilidade exige código e validação de domínio.

## Compor páginas com um catálogo de blocos

A unidade de composição é o bloco editorial. Uma página pode combinar abertura, texto rico, cards, perguntas frequentes e chamadas para ação, conforme sua finalidade.

Um exemplo de composição é:

```text
Abertura da página
→ Introdução em texto rico
→ Cards de informações
→ Perguntas frequentes
→ Chamada para ação
```

O catálogo tipado relaciona os blocos disponíveis aos schemas e aos componentes que os renderizam. Isso permite verificar a cobertura dessa relação com TypeScript, em vez de depender apenas da lembrança de atualizar vários pontos.

Também existe uma decisão de granularidade: criar um novo bloco para cada diferença visual aumenta o catálogo e o esforço de manutenção. Quando a intenção editorial continua igual, uma variante pode resolver melhor. Uma mudança na estrutura ou no significado do conteúdo pode justificar um bloco próprio.

## Oferecer escolhas que o sistema consegue sustentar

Dar autonomia editorial não exige expor todas as propriedades de CSS no painel. No CMS, a apresentação usa componentes, tokens semânticos e opções controladas.

Por exemplo, uma abertura pode oferecer modelos de apresentação definidos. O contrato abaixo é ilustrativo e simplifica essa ideia:

```ts
type HeroVariant = "default" | "centered" | "split";

type HeroContent = {
  title: string;
  description?: string;
  variant: HeroVariant;
};
```

O editor escolhe entre possibilidades que os componentes sabem apresentar. A equipe de desenvolvimento continua responsável por responsividade, contraste e comportamento.

Há um custo nessa escolha: o catálogo precisa evoluir quando surge uma necessidade legítima que ele ainda não representa. Em troca, cada página deixa de exigir uma combinação livre de estilos que será difícil manter depois.

> Reutilização funciona melhor quando o contrato deixa claro o que pode variar e o que precisa permanecer consistente.

## Manter informações globais fora das páginas

Cabeçalho, rodapé e configurações institucionais não pertencem ao conteúdo de uma página específica. No Payload, esses dados ficam em estruturas globais.

Isso evita cadastrar o mesmo contato ou menu em vários documentos. Os blocos continuam cuidando do conteúdo local; a composição do site usa os valores compartilhados onde eles são necessários.

Os links internos também merecem um contrato próprio. Na base CMS, eles podem apontar para relacionamentos com páginas. O endereço público é resolvido a partir dessa referência, reduzindo a dependência de slugs digitados manualmente em vários lugares.

## Tratar publicação como parte da arquitetura

Salvar conteúdo, publicar e desativar uma página são ações diferentes. Na base, o estado editorial do Payload convive com um estado de ciclo de vida.

| Situação | Comportamento público |
| --- | --- |
| Ativa e publicada | Pode ser exibida |
| Ativa e em rascunho | Não é exibida publicamente |
| Inativa | Não é exibida publicamente |

Essa regra precisa aparecer nas consultas públicas e na resolução de links. Não basta esconder um botão no painel.

Os papéis de administrador e editor têm políticas de acesso aplicadas pelas APIs do CMS. O preview também exige autorização: a possibilidade de consultar um rascunho não deve ser confundida com a leitura pública de uma página.

O histórico de versões preserva estados do conteúdo, enquanto os logs de auditoria registram ações editoriais. São responsabilidades complementares.

## Evoluir sem esquecer o conteúdo persistido

Alterar o tipo de um campo ou remover uma variante pode parecer uma mudança pequena no código. Para uma página salva no banco, ela pode mudar o significado dos dados ou impedir a renderização.

A base documenta evolução de schema e mantém verificações com conteúdo antigo e novo. Os cenários de validação também abrangem composição de páginas, links, mídia, preview e permissões.

Meu critério aqui é avaliar uma mudança em duas direções:

- O novo conteúdo consegue expressar a necessidade atual?
- O conteúdo que já existe continua sendo interpretado corretamente?

## Aplicar a base a um portal existente

A migração do Meu Imóvel Regular é uma aplicação concreta dessa plataforma. O desafio passa a ser mapear páginas WordPress/Live Composer para blocos, preservar referências e importar o acervo de forma controlada.

A base CMS fornece o destino editorial. Os importadores têm outra responsabilidade: traduzir o legado, identificar conflitos e preparar o conteúdo para revisão. Por isso, esses trabalhos têm cases separados no portfólio.

O aprendizado que levo dessa organização é que um CMS reutilizável depende tanto dos limites quanto dos componentes. Uma base útil permite editar o que muda com frequência e mantém explícitas as regras que precisam de tratamento técnico.

Você pode ver mais detalhes nos cases do [CMS institucional da SMUL](/pt/work/smul-cms) e da [migração do Meu Imóvel Regular](/pt/work/meu-imovel-regular).
