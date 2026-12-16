# Histórico de evolução

Este arquivo registra entregas relevantes e sua validação. Datas usam o calendário do projeto em São Paulo. O histórico Git complementa os detalhes por arquivo.

## 2026-12-16 — Hero compacta com Encrypted Text

- A Hero da Home ganhou apresentação mais concisa, texto em PT/EN/ES, fotografia menor e remoção do badge e das linhas de status. O título mantém um único `h1` e anima apenas a expressão após a parte estática.
- `EncryptedText` usa texto estável no HTML inicial, revela uma vez na entrada da página e permanece estático com movimento reduzido. A revelação foi ajustada para 36ms por caractere, sem repetição no hover. A largura das letras e a quebra por palavras ficam estáveis durante o efeito.
- Verificação: lint dos arquivos alterados, typecheck e build com 39 páginas passaram. `/pt`, `/en` e `/es` responderam 200 com os títulos finais e sem o badge antigo.

## 2026-12-14 — ajustes da Home

- A trajetória na Home ganhou introduções factuais para as duas experiências profissionais, logo da ETEC na formação e hovers discretos nos tópicos e nas abas. A página Sobre conserva sua apresentação anterior.
- As imagens existentes em Projetos Selecionados agora levam ao respectivo case e recebem transição de escala, borda e sombra no hover ou foco. O link de código no GitHub foi removido apenas dos cards da Home; permanece na listagem de projetos.
- Validação: typecheck, ESLint dos arquivos alterados, `git diff --check` e build com 39 páginas passaram.

## 2026-12-11 — botões de currículo e contato

- A Hero usa o Download Progress da Shadcn Space para baixar o PDF do currículo com progresso real, cancelamento, estado de conclusão e tentativa novamente em caso de erro. Após receber o arquivo, aguarda 900ms para a animação terminar antes de iniciar o download no navegador. Os textos foram adaptados para português, inglês e espanhol.
- O CTA de contato usa o With Icon da mesma origem: o ícone desliza no hover e no foco, e o link continua abrindo o e-mail configurado. Movimento reduzido desativa o deslocamento.
- Corrigida a composição do `DropdownMenuTrigger` no exemplo Language Selector, que bloqueava a checagem de tipos antes desta entrega.
- Verificação: `npm run typecheck`, ESLint dos arquivos alterados, `npm run build` com 39 páginas geradas e `git diff --check` passaram.

## 2026-12-11 — alternador de tema e transições entre páginas

- `ThemeSwitch` passou a usar `ThemeTogglerButton` e ícones animados de sol/lua do Animate UI. O componente foi ligado ao `setAppearance` existente, com os modos claro/escuro; cabeçalho e rodapé continuam sincronizados e a preferência permanece em `localStorage`.
- `PageTransition` envolve o conteúdo das rotas no layout `(site)` com efeito `fade`. Cabeçalho, contato e rodapé permanecem estáveis; a troca de idioma continua recarregando o documento para atualizar o idioma do layout raiz.
- Verificação: build com 39 rotas, typecheck e ESLint passaram. No Edge headless em produção, o clique mudou o tema e os dois ícones; a navegação `/pt` → `/pt/work` acionou a View Transition, sem exceções. Em 390px, os controles mantiveram altura de 44px e não houve overflow.

## 2026-12-11 — navbar redimensionável com Motion

- O aviso de movimento reduzido revelou que a preferência do dispositivo desativava a transição também na prévia local. Em desenvolvimento, `MotionConfig` permite pré-visualizar a navbar mesmo com essa preferência ativa; a versão de produção continua respeitando a escolha do dispositivo. No Edge, com movimento reduzido ativo, a prévia mostrou 1136 → 1041 → 886 → 864px e a expansão correspondente, sem avisos; o build de produção aplicou a largura final imediatamente, também sem avisos.
- O componente instalado da Aceternity foi adaptado como `ResizableNavbar` e ligado ao cabeçalho existente. O cálculo considera a largura disponível, o breakpoint móvel e o menu aberto; Motion anima a largura efetiva com spring, enquanto os tokens e o CSS mantêm a identidade visual.
- Removida a largura compacta concorrente no CSS que fazia a contração saltar diretamente ao tamanho final. O conteúdo, as rotas, o menu hambúrguer e os controles de aparência permanecem no cabeçalho atual. A dependência de ícones do demo foi removida.
- Validação no Edge headless com `prefers-reduced-motion: no-preference`: em 1440px, a contração passou de 1136px por 1050px e 890px até 864px; a expansão voltou por 964px até 1136px. Em 768px e 500px também houve valores intermediários. A altura ficou estável e não houve overflow em 1440, 1024, 768, 500, 390 ou 320px; o menu aberto em 500px voltou à largura disponível. Movimento reduzido aplicou a largura final imediatamente. `npm.cmd run build`, `npm.cmd run typecheck` e ESLint dos componentes alterados passaram.

## 2026-12-11 — migração de estilos para Tailwind e shadcn/ui

- Instalados Tailwind CSS v4 e integração PostCSS; `components.json` configura shadcn/ui. Os tokens e paletas existentes agora alimentam `@theme inline`.
- Removidos os 17 CSS Modules. Componentes de conteúdo, projetos, artigos, experiência e controles usam classes Tailwind. A hero, a navbar e a prosa mantêm CSS específico na camada `components` para animações e seletores complexos.
- A primitiva `Button` do shadcn/ui atende links de ação, filtros, abas, controle de tema e navegação da galeria. Rotas, traduções e conteúdo foram preservados. A animação de expansão/contração da navbar fica para revisão posterior.
- Verificação: `npm.cmd run build` gerou 39 páginas; `npm.cmd run typecheck`, `npx.cmd eslint src`, `git diff --check` e cinco testes passaram. Os testes exigiram execução fora da sandbox porque `tsx` falhou antes de executá-los com `uv_os_get_passwd`/`ENOMEM` nela. Inspeção no Edge headless por CDP confirmou largura de documento sem overflow em 320px e 390px, com menu móvel visível, nas páginas principais e no case Leaf.ON. Menu móvel, troca de tema e idioma, filtro de projetos e abas responderam às interações. Capturas de Home, Sobre e Projetos em 390px e Home/Projetos no desktop foram conferidas.

## 2026-12-11 — transições da navbar

- Corrigida a oscilação ao redor de 100px de scroll: a redução de altura fazia o navegador ajustar `scrollY` e alternar repetidamente o estado compacto. No Edge, a 104px, a classe mudava entre os estados quando `scrollY` oscilava entre 100 e 101px. A altura agora permanece constante; largura, espaçamento horizontal, superfície, borda, sombra e desfoque animam por 900ms, sem atraso.
- Os links do desktop recebem uma cápsula de fundo que desliza entre eles no hover e no foco, inspirada no exemplo da Aceternity. O sublinhado continua indicando a página atual. O menu móvel mantém seu comportamento e o movimento reduzido desativa as animações.
- Validação no Edge headless: a 104px, a classe compacta mudou uma vez e `scrollY` permaneceu estável; o header ficou centralizado, com altura constante e sem overflow nas larguras de 1920, 1440, 1280, 1024, 960, 768, 390 e 360px, além de 401 e 500px. Scroll lento, reversão rápida, hover/foco durante a transição, troca de página, idioma e tema, menu móvel e movimento reduzido foram conferidos. Abaixo de 400px, a largura não diminui para preservar os controles.
- Verificação final: `npm.cmd run build`, `npm.cmd run typecheck`, `npx.cmd eslint src` e `git diff --check` passaram. Os cinco testes passaram fora da restrição do ambiente; nela, `tsx` falha antes dos testes em `uv_os_get_passwd`/`ENOMEM`. O lint global ainda aponta o `require()` do JavaScript exportado em `Wireframe/_runtime/react-dom.js`, fora de `src`.

## 2026-12-09 — navbar redimensionável ao rolar

- Adaptado o comportamento da referência Resizable Navbar: depois de 100px de rolagem, o cabeçalho reduz a largura com transição em CSS e recebe sombra e desfoque discretos. A implementação usa um pequeno componente cliente e mantém a navegação, o tema e o idioma visíveis.
- A transição passou a animar a largura efetiva por 650ms, com uma curva de aceleração mais gradual. Isso evita a pausa visual que ocorria ao animar `max-width` em viewports menores que o limite inicial.
- Em telas até 400px, a largura não diminui; no mobile, o menu aberto usa toda a largura disponível. A preferência por movimento reduzido elimina a transição. Nenhuma dependência foi adicionada.
- Validação: `npm.cmd run typecheck`, ESLint dos componentes alterados, `npm.cmd run build` com 39 páginas geradas e `git diff --check` passaram. O HTML estático em português mantém cabeçalho, menu, controles e `main`. Animação e larguras renderizadas ainda precisam de inspeção visual em navegador.

## 2026-12-09 — navegação mais limpa

- Cabeçalho com links editoriais e sublinhado ativo, contato em texto, tema compacto e menu de idiomas com siglas e nomes completos. Paleta mantida no rodapé; links de idioma do rodapé agora usam siglas textuais.
- Em telas até 960px, menu hambúrguer com navegação vertical e contato. O botão anuncia o estado, mantém ordem de foco coerente com a disposição visual e fecha a lista ao navegar, clicar fora ou pressionar Escape. Rótulos adicionados nos três idiomas.
- Removida a compactação por scroll que escondia idioma e tema. O menu de idiomas usa `details` nativo, permite fechamento por Escape e preserva a rota ao trocar de idioma.
- Validação: `npm.cmd run typecheck`, ESLint dos componentes de navegação, `npm.cmd run build` com 39 páginas geradas e `git diff --check` passaram. HTML gerado conferido nos três idiomas para botão, estado inicial fechado, lista e contato. A captura visual headless não foi concluída neste ambiente: Edge falhou no processo gráfico e Brave não produziu imagem. Revisão visual e interação no navegador permanecem pendentes.

## 2026-12-02 — entrada e microinterações da Hero

- Título principal mantido como um `h1` com duas linhas lógicas reveladas por máscara. A expressão “sistemas internos” ganha contraste e o ponto final usa a cor de destaque em português, inglês e espanhol.
- Cabeçalho e elementos da Hero entram em sequência breve. O retrato preserva a mídia e recebe parallax leve por variáveis CSS controladas por um componente cliente pequeno, sem estado React por movimento.
- Botões da Hero receberam ícones, deslocamento e feedback de pressão; links sociais, navegação e seletores de aparência/idioma receberam estados mais claros de hover e foco. O indicador de scroll foi dispensado porque o CTA “Ver projetos” já oferece esse destino.
- `prefers-reduced-motion` remove a entrada e o parallax; a Hero continua legível sem JavaScript. Nenhuma dependência foi adicionada.
- Validação: `npm run typecheck`, `npx eslint src` e `npm run build` passaram; 39 páginas geradas. HTML estático verificado com um `h1` e um `main` por Home, retrato e link de projetos em `/pt`, `/en` e `/es`. `npm test` falhou antes de executar os testes por `uv_os_get_passwd`/`ENOMEM` no carregamento de `tsx`; `npm run lint` continua falhando no JavaScript exportado em `Wireframe/_runtime/`, fora de `src`.
- Comparação visual em navegador não realizada nesta sessão; responsividade, animação e parallax ainda precisam de inspeção visual.

## 2026-12-02 — documentação alinhada ao projeto atual

- README, guia geral de conteúdo, arquitetura, sistema de design, roadmap e contexto atualizados para três idiomas, sete cases e o artigo `reusable-cms` publicado para avaliação local.
- Home atual, formato dos cases em TypeScript e artigos em Markdown, contatos e arquivos já cadastrados descritos conforme o código. DEC-013 registra a evolução das decisões iniciais; registros anteriores permanecem como histórico.
- Pendências de revisão editorial, mídia, acessibilidade, deploy e alinhamento de versões mantidas no roadmap. `references/README.md` já tinha alterações locais do autor e não foi editado nesta entrega.
- Verificação: rotas, configurações, conteúdo e versões instaladas conferidos no repositório; links relativos dos documentos editados e `git diff --check` verificados. Apenas documentação alterada, sem build ou testes de aplicação nesta entrega.

## 2026-12-01 — primeiro artigo: CMS reutilizável

- Artigo `reusable-cms` escrito em português, inglês e espanhol, a partir da documentação da base CMS da SMUL, e marcado como publicado para avaliação local.
- Inclui explicação das camadas, composição por blocos, variantes, conteúdo global, autorização, ciclo de vida e evolução de schemas. Código apresentado como exemplo ilustrativo, com tabelas e links aos cases independentes.
- Data editorial: 2026-12-01; tempo de leitura calculado em cinco minutos por idioma.
- As outras pautas foram removidas pelo autor e não foram recriadas.

## 2026-12-01 — artigos escritos em Markdown

- Artigos em `src/content/writing/articles/{slug}/{idioma}.md`, com frontmatter YAML validado, tempo de leitura estimado e URL derivada da pasta.
- As seis pautas foram migradas para dezoito rascunhos Markdown. Os catálogos TypeScript antigos foram substituídos pela descoberta de arquivos; nada foi publicado automaticamente.
- Rota de leitura `/[locale]/writing/[slug]` com componentes separados para cabeçalho e corpo; Markdown/GFM com listas, tarefas, tabelas, links, imagens e blocos de código. HTML/JSX não é executado; URLs passam pelo filtro do renderizador.
- Listagem e home consomem somente artigos publicados no idioma atual, em ordem de data. Rascunhos, slugs inválidos e traduções ausentes não são acessíveis pela rota de leitura.
- Modelo pronto em `src/content/writing/templates/pt-BR.md` e guia de autoria atualizado.
- Dependências: `react-markdown`, `remark-gfm`, `yaml`, `server-only`; `tsx` para os testes TypeScript.
- Validação: testes de parser/repositório, lint e TypeScript; build com fixture publicada temporária confirmou renderização de Markdown, código, tabela e tarefas, metadados, apenas um H1 e filtragem de protocolo inseguro. A fixture foi removida e a compilação final mantém apenas os rascunhos. Não houve revisão visual em navegador.

## 2026-12-01 — separação do CMS institucional e Meu Imóvel Regular

- Sete projetos com cards e páginas próprias nos três idiomas. O CMS mantém `/work/smul-cms` e a migração passa a `/work/meu-imovel-regular`, sempre sob o prefixo de idioma.
- Conteúdo da plataforma permanece no CMS; diagnóstico do legado, importadores e resultados documentados ficam na migração. Links recíprocos explicitam o compartilhamento da base.
- A home destaca os dois profissionais, mantendo Leaf.ON e Cozinha.AI em seguida. Mídias independentes continuam sem imagens cadastradas.
- Validação: TypeScript, lint dos arquivos alterados e `git diff --check` aprovados.

## 2026-12-01 — Meu Imóvel Regular no case profissional

- Case `smul-cms` ampliado para conectar o CMS institucional à migração do portal Meu Imóvel Regular, nos três idiomas, preservando a rota existente.
- Incluídos levantamento do WordPress/Live Composer, conversão de conteúdo e links, importação em duas passadas, simulação, checkpoints e proteção contra sobrescrita.
- Evidências descritas como testes documentados em PostgreSQL temporário: dez rascunhos e 57 mídias no lote com Header/Footer. Revisão e publicação continuam pendentes.
- Resumo e título compartilhados atualizados na home e coleção. Nenhum dump, arquivo interno ou mídia adicional foi publicado.
- Validação: TypeScript, ESLint do conteúdo e `git diff --check` aprovados.

## 2026-12-01 — enriquecimento do case CMS · SMUL

- Resumo e case atualizados nos três idiomas a partir da documentação local do CMS: arquitetura, composição por blocos, preview, mídia, permissões, ciclo de vida, auditoria e design system.
- Stack complementada com React e Lexical. A home mantém resumo curto; os detalhes ficam no case.
- Escopo editorial separado das integrações de domínio ainda em preparação. Sem métricas de produção ou mídias inventadas.
- Validação: ESLint do conteúdo de projetos, TypeScript e `git diff --check` aprovados.

## 2026-12-01 — páginas de projeto e home mais direta

- Seis cases em português, inglês e espanhol em `/[locale]/work/[slug]`, com metadados e 404 para slugs desconhecidos.
- Conteúdo tipado por idioma separado da composição: mídia → stack e links → descrição → seções configuráveis.
- Componentes de galeria, recursos e narrativa reutilizáveis. Galeria preparada para imagens, vídeos locais com legendas, controles e rolagem por toque. Sem reprodução automática; movimento reduzido respeitado.
- Capas reais usadas como mídia inicial; apenas o Cozinha.AI possui links de repositórios fornecidos. Mídia e links ausentes são omitidos.
- Cards levam aos cases. A home mantém destaque profissional da SMUL, seguida de Leaf.ON e Cozinha.AI; processo e capacidades saíram da home. Os componentes e seus dados continuam disponíveis para reutilização. Artigos só aparecem na home quando publicados.
- Validado: build com 18 cases e 33 páginas geradas ao todo, TypeScript, ESLint de `src`, checagem dos HTMLs gerados (idiomas, títulos, retorno, seções e links) e ordem dos cards da home.
- Limite: não houve validação visual em navegador nem teste interativo de carrossel/vídeo. As mídias fornecidas são capas únicas; controles múltiplos aparecem quando mais itens são cadastrados.

## 2026-11-21 — v0.1: transposição das quatro páginas do wireframe

### Resultado

A Home parcial e as três páginas provisórias foram substituídas pela composição das páginas `Main`, `Work`, `About` e `Writing` da pasta `Wireframe`. O design permanece em evolução.

### Estrutura e interface

- Layout compartilhado com navegação em cápsula, indicação da rota atual, contato e rodapé.
- Container, botões, filtros, títulos, mídia, princípios e redes reutilizáveis.
- Apresentações de projetos e textos reutilizadas entre Home e páginas de coleção.
- Filtros de projetos por contexto e textos por assunto; artigos podem pertencer a várias categorias.
- Experiência profissional reutilizada em Home/Sobre, com abas trabalho/formação e teclado.
- Conteúdo separado por idioma e metadados independentes de tradução.
- Tema claro/escuro e paletas Unix-like, Clássica e Editorial+, sincronizados e persistidos.
- Fontes Schibsted Grotesk e JetBrains Mono incluídas com suas licenças e carregamento local.
- Layouts fluidos, adaptações móveis, foco visível e movimento reduzido.
- Remoção dos componentes provisórios sem uso. Nenhuma dependência nova.

### Conteúdo

Projetos, pautas e arquivo são prévias sinalizadas. Não foram publicados cases nem artigos fictícios. Formação, imagens, currículo e canais reais continuam pendentes. Datas e descrições da experiência foram transpostas do wireframe e precisam de revisão editorial.

### Decisões

Manter CSS Modules e tokens; adiar shadcn e MDX até existir necessidade concreta; representar publicação explicitamente; compartilhar componentes com reutilização real. Ver DEC-009 a DEC-012 no contexto do projeto.

### Validação

- `npm run typecheck`: aprovado.
- `npm run build`: aprovado; oito rotas de conteúdo pré-renderizadas, além das rotas técnicas do Next.js. O alerta de segurança descrito abaixo permanece.
- Navegador Chromium/Brave: oito rotas com idioma, título, navegação ativa e um `h1`/`main` por página.
- Filtros: projetos 4/2/1/1 por contexto; textos 6 no total e 2/3/3 por assunto, incluindo múltiplas categorias.
- Abas de experiência: clique e navegação por teclado com ArrowRight/Home.
- Tema e paleta: sincronização entre cabeçalho/rodapé, persistência após navegação e funcionamento com gravação de storage bloqueada.
- Troca de idioma: caminho preservado. Ela carrega um novo documento para inicializar o root layout no idioma escolhido.
- Responsividade: quatro páginas sem overflow horizontal em 320px, 390px, 768px e 1024px; oito rotas também verificadas em 1440px.
- Movimento reduzido: animações/transições desativadas e rolagem suave removida.
- Nenhum erro de console ou exceção de hidratação na rodada final do navegador.
- Navegação interna com `next/link`: sem recarregar o documento e sem erros de console. Raiz com redirecionamento 307 para `/pt`; rota inexistente e idioma inválido com 404.
- `git diff --check`: aprovado.

A validação no navegador usou scripts temporários via Chrome DevTools Protocol, sem adicionar dependências ou infraestrutura de testes ao projeto. Leitor de tela, auditoria de contraste e Lighthouse ainda não foram executados. As imagens e o conteúdo definitivo continuam pendentes.

O Next.js emitiu um alerta de segurança para a versão 16.4.2 já instalada na base. A atualização do framework está registrada no roadmap; não foi incluída nesta transposição.

## Como registrar a próxima entrega

Adicione uma entrada no topo com data, problema/resultado, mudanças relevantes e verificações executadas. Diferencie o que foi implementado do que ainda é uma proposta. Registre decisões duradouras no Decision Log e mantenha o roadmap coerente.
