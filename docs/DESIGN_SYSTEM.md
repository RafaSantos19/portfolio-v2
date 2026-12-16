# Sistema de design em evolução

Versão visual de origem: **0.1 — transposição do wireframe**, em 2026-11-21. Estado documentado em **2026-12-11**; tipografia, conteúdo e acabamento ainda podem mudar.

## Direção atual

Interface editorial, com tipografia expressiva, linhas de separação, áreas de projeto amplas e metadados monoespaçados. A referência de implementação é a pasta `Wireframe/`, preservada como fonte original.

A página inicial renderiza: apresentação → quatro projetos selecionados → experiência → até dois textos recentes → contato. Processo e capacidades permanecem no código, mas saíram da composição atual. As páginas internas reaproveitam elementos visuais com composição própria; cases e artigos têm páginas de leitura.

As áreas pontilhadas indicam mídia ainda ausente em alguns cases. Retrato, currículo e algumas capas já foram cadastrados; não foram criados screenshots, métricas ou resultados fictícios para preencher lacunas.

## Tokens

```text
Primitivos → papéis semânticos → componentes
```

| Papel | Tokens |
| --- | --- |
| Superfícies | `--bg-page`, `--bg-section`, `--bg-surface`, `--bg-surface-strong` |
| Texto | `--text-primary`, `--text-secondary`, `--text-tertiary`, `--text-accent` |
| Bordas | `--border-subtle`, `--border-default`, `--border-strong` |
| Ações | `--action`, `--action-hover`, `--action-active`, `--action-text`, `--action-soft` |
| Sinais | `--signal`, `--signal-hover`, `--signal-soft` |
| Foco | `--focus-ring` |
| Mídia pendente | `--placeholder-bg`, `--placeholder-dot` |
| Layout | `--page-width`, `--page-gutter`, `--section-space` e escala `--space-*` |
| Tipografia | `--font-sans`, `--font-mono`, `--text-*`, `--display-*` |
| Forma e movimento | `--radius-*`, `--motion-*` |

Cores hexadecimais ficam no arquivo de tokens; componentes consomem papéis semânticos. Antes de criar um token, verifique se o papel já existe. A largura máxima atual é 75rem; títulos, margens e intervalos usam escalas fluidas.

## Paletas e temas

| Paleta | Identidade |
| --- | --- |
| Unix-like, padrão inicial | Papel, tinta, rust e olive |
| Clássica | Neutros com ação em laranja |
| Editorial+ | Neutros quentes com rust e sinal azul esverdeado |

Cada paleta tem tema escuro e claro. A primeira visita abre em Unix-like escuro, conforme a direção atual. A preferência explícita é persistida; a preferência do sistema operacional não é utilizada nesta versão.

O cabeçalho mantém tema e idioma acessíveis em todas as larguras. O idioma aparece como sigla e abre uma lista com os nomes completos; no rodapé, os três idiomas ficam visíveis como links. A seleção de paleta permanece no rodapé. Até 960px, as páginas e o contato ficam em um menu hambúrguer abaixo da linha principal. Após 100px de rolagem, a navegação reduz sua largura: até 54rem no desktop e a 90% do espaço disponível em telas de 401px a 960px. `ResizableNavbar` anima a largura efetiva com spring do Motion nas duas direções; espaçamento, sombra e superfície acompanham por CSS. A altura permanece constante para não alterar o scroll. Até 400px, a largura permanece integral; com o menu móvel aberto, largura e espaçamento retornam aos valores completos para acomodar os controles. Tema e idioma permanecem visíveis durante a rolagem. Em produção, movimento reduzido remove a transição; em desenvolvimento, a prévia a mantém visível para avaliação.

## Tipografia

Schibsted Grotesk e JetBrains Mono reproduzem a escolha do wireframe. Arquivos WOFF2 latinos e respectivas licenças SIL OFL estão em `src/styles/fonts/`. O Next.js carrega as fontes com `next/font/local`; não há download de fontes no build nem requisição ao Google durante a visita.

`src/styles/fonts.ts` define carregamento, faixas de peso e variáveis. `tokens/typography.css` define os papéis usados pelos componentes. Os arquivos atuais cobrem o conteúdo em português e inglês; novos idiomas podem exigir outros subconjuntos.

## Componentes e comportamento

- Botões de ação têm formato de cápsula; links de texto mantêm sublinhado ou contexto de navegação claro.
- Filtros usam botões reais, `aria-pressed`, contagem por categoria e anúncio do total de resultados.
- As abas de experiência usam `tablist`, `tab`, `tabpanel`, foco móvel e teclas esquerda/direita, Home e End.
- A navegação identifica a página atual com `aria-current="page"`.
- O botão de tema troca os ícones de sol e lua com Animate UI, preservando os modos claro/escuro e a preferência salva. A navegação entre páginas do mesmo idioma usa uma transição `fade` no conteúdo; cabeçalho, contato e rodapé permanecem estáveis.
- A navegação do cabeçalho usa texto e sublinhado para o item ativo. No desktop, uma cápsula discreta acompanha hover e foco entre os links; o contato é um link discreto. No mobile, o botão do menu anuncia o estado aberto/fechado, e a lista fecha ao navegar, clicar fora ou pressionar Escape. O seletor de idioma preserva a rota atual e oferece fechamento por Escape.
- A assinatura de processo responde a hover e foco; as etapas permanecem legíveis sem movimento.
- Na Hero da Home, o único `h1` combina uma expressão estática com `EncryptedText` na segunda parte. O texto final é legível por leitores de tela; a revelação ocorre uma vez na entrada da página e respeita movimento reduzido. A composição compacta mantém ações e links sociais junto ao texto, fotografia à direita no desktop e coordenadas discretas abaixo dela.
- O retrato usa parallax de até 4 px no painel, 6 px na moldura e 3 px na etiqueta, somente com ponteiro fino e movimento permitido. Os botões da Hero, os links sociais e a navegação têm feedback curto de hover e foco; `prefers-reduced-motion` preserva tudo legível sem movimento.
- Estados pendentes são informativos. Não parecem botões habilitados e não abrem destinos inexistentes.

A lista de projetos combina destaque amplo e itens em duas colunas. Artigos usam linhas editoriais. Em telas menores, a composição passa para uma coluna e a assinatura de processo se torna vertical.

## Acessibilidade e responsividade

Foco visível, link para pular ao conteúdo, um `main`, um `h1` por página e controles de pelo menos 44px integram a base. Fontes respeitam unidades relativas. `prefers-reduced-motion` remove animações/transições e a rolagem suave.

A entrega deve ser revisada em 320px, 390px, 768px, 1024px e desktop. A ausência de overflow não substitui revisão visual, auditoria de contraste e testes com leitor de tela. Estes últimos permanecem no roadmap.

## Registrar mudanças de design

1. Defina a necessidade e quais páginas serão afetadas.
2. Altere tokens para decisões globais e classes Tailwind para decisões locais. Use CSS na camada `components` para prosa, seletores complexos e animações.
3. Verifique os três idiomas, os dois temas e as três paletas.
4. Confira teclado, movimento reduzido e telas pequenas.
5. Registre a entrega em `CHANGELOG.md` e atualize esta especificação se houver uma nova regra.
6. Registre alternativas e consequências no Decision Log quando a decisão for duradoura.

O número da versão visual descreve a evolução da interface. Não significa aprovação final do design nem publicação do site.
