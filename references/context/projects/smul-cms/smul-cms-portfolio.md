# CMS institucional da SMUL — Plataforma editorial reutilizável

**Categoria:** Projeto profissional · Desenvolvimento full stack · CMS  
**Contexto:** Estágio na Secretaria Municipal de Urbanismo e Licenciamento de São Paulo (SMUL/PMSP)  
**Minha atuação:** Principal desenvolvedor da base reutilizável do CMS  
**Vídeo:**

## Descrição curta

Plataforma editorial com Next.js e Payload CMS para criar e manter páginas institucionais por blocos, com preview, permissões, auditoria e opções visuais controladas.

## Problema e solução

As equipes editoriais precisam atualizar páginas sem depender de alterações no código. A base do CMS oferece composição de páginas e gestão de conteúdo dentro de limites definidos pelo design system, enquanto schemas, componentes de apresentação, regras de domínio e integrações mantêm responsabilidades separadas.

## Principais funcionalidades

- Catálogo tipado de 14 blocos editoriais, com texto rico em Lexical, cards, FAQ, imagens, galeria, carrossel e vídeo incorporado.
- Páginas, mídias, usuários e temas com modelos próprios; cabeçalho, rodapé e configurações institucionais compartilhados.
- Rascunhos, preview tradicional e Live Preview autenticado antes da publicação.
- Biblioteca de mídia com texto alternativo obrigatório e opções controladas de apresentação.
- Navegação e busca configuráveis, SEO por página e sitemap do conteúdo público.
- Papéis de administrador e editor, políticas de acesso nas APIs e logs de auditoria do ciclo de vida das páginas.

## Stack tecnológica

- **Aplicação:** TypeScript, Next.js e React.
- **CMS e edição:** Payload CMS e Lexical.
- **Apresentação:** Componentes reutilizáveis, blocos tipados e tokens semânticos de cor.

## Arquitetura e diferenciais técnicos

- Next.js e Payload CMS convivem na mesma aplicação; schemas definem o conteúdo editável e componentes React o apresentam.
- Links internos podem referenciar páginas, evitando depender de slugs repetidos manualmente.
- A leitura pública considera apenas páginas ativas e publicadas; desativação e publicação têm estados independentes.
- Histórico de versões e evolução dos schemas consideram a compatibilidade com conteúdo já salvo.
- Variantes visuais e regras de contraste permitem edição sem CSS arbitrário no painel.

## Resultado

A documentação do projeto registra validações de composição, preview, permissões, navegação, mídia e compatibilidade de schemas. O case do portfólio não apresenta métricas de adoção nem afirma implantação em produção.

## Minha participação

Atuei como principal desenvolvedor da base reutilizável durante o estágio na SMUL, conectando a arquitetura do CMS à experiência de edição e à apresentação das páginas. A migração do portal Meu Imóvel Regular, que utiliza essa base, tem documentação própria.

## Links

- [Case do CMS no portfólio](/pt/work/smul-cms)
- [Projeto Meu Imóvel Regular](../meu-imovel-regular/meu-imovel-regular-portfolio.md)

<!-- Nota editorial: este documento resume o case e as fontes listadas em src/content/projects/README.md. Confirmar eventuais métricas de uso ou publicação antes de adicioná-las. -->
