# Componentes de terceiros

Este catálogo registra a origem e o estado dos componentes copiados para o projeto. `components.json` guarda os endereços dos registries, mas não informa quais componentes foram instalados, adaptados ou colocados em uso. O código instalado pelo shadcn/ui fica no repositório e pode ser editado localmente; a CLI também pode instalar dependências declaradas pelo componente. Consulte o [guia da CLI](https://ui.shadcn.com/docs/cli) antes de adicionar novos itens.

## Onde colocar

- `references/`: links, imagens e ideias visuais; não é código da aplicação.
- `src/components/<origem>/`: código copiado de um registry ou biblioteca, preservando a origem no nome da pasta. Mantenha a adaptação específica do portfólio em `layout/`, `shared/` ou `features/` quando ela tiver responsabilidade própria.
- `src/components/ui/`: primitivas locais reutilizáveis, inclusive as instaladas do shadcn/ui. A origem de cada item instalado deve constar neste catálogo.

**Em uso** significa que uma rota ou um componente do site importa o item. **Em teste** significa que o arquivo está no repositório, mas ainda não é importado pelo site. A classificação descreve o uso atual, não a qualidade do componente.

## Inventário atual

| Origem | Arquivos | Estado | Pacotes relevantes | Observação |
| --- | --- | --- | --- | --- |
| [Aceternity UI](https://ui.aceternity.com/components/resizable-navbar) | `src/components/ui/resizable-navbar.tsx` | Em uso | `motion` | Adaptado para o `SiteHeader`; é código local. |
| [Animate UI](https://animate-ui.com/) | `buttons/theme-toggler.tsx`, `components/page-transition.tsx` em `src/components/animate-ui/` | Em uso | `@animate-ui/react`, `motion`, `cn` | Usados na aparência e nas transições de rota. |
| [Animate UI](https://animate-ui.com/) | `src/components/animate-ui/backgrounds/glyph.tsx` | Em teste | Pacotes já usados pelos itens acima | Nenhum import do site encontrado. |
| [React Bits: Specular Button](https://reactbits.dev/components/specular-button) e [Staggered Menu](https://reactbits.dev/components/staggered-menu) | `src/components/react-bits/ui/SpecularButton.jsx`, `StaggeredMenu.jsx` e seus CSS | Em teste | `gsap` apenas para `StaggeredMenu` | Nenhum import do site encontrado; os arquivos JSX não passam pelo `typecheck` atual (`allowJs: false`). |
| [Shadcn Space: Button](https://shadcnspace.com/components/button) | `src/components/shadcn-space/button/download-progress.tsx`, `with-icon.tsx` | Em uso | Dependências já presentes | Variantes Download Progress e With Icon adaptadas para o currículo na Hero e o contato no CTA compartilhado. O progresso do PDF vem do download real. |
| [Shadcn Space: Dropdown Menu](https://shadcnspace.com/components/dropdown-menu) | `src/components/shadcn-space/dropdown-menu/language-selector.tsx` | Em teste | Dependências já presentes | Variante Language Selector; ainda não é importada pelo site. |
| [shadcn/ui](https://ui.shadcn.com/) | `src/components/ui/button.tsx` | Em uso | `class-variance-authority`, `radix-ui`, `clsx`, `tailwind-merge` | Primitiva local do portfólio. |
| [shadcn/ui](https://ui.shadcn.com/) | `src/components/ui/badge.tsx`, `dropdown-menu.tsx` | Em teste | `class-variance-authority`, `radix-ui`, `cn` | No momento, só `language-selector.tsx` os importa. |

Os endereços dos registries configurados estão em [`components.json`](../components.json). Ao adicionar um item, registre aqui o link **específico do componente**, o estado, os pacotes novos e qualquer mudança relevante no código original. Para uma atualização futura, registre também a versão ou o commit de origem quando disponível.

## Critério para manter

1. Antes de instalar, confira o código e as dependências propostas pelo registry. A CLI oferece `--dry-run` e `--view` para inspecionar um item sem adicioná-lo.
2. Mantenha um teste identificado neste catálogo e fora das rotas até decidir usá-lo. Se ele exigir um pacote novo, avalie o custo desse pacote antes de adotá-lo. Ao descartar o teste, remova também a dependência que não tiver outros usos.
3. Ao adotar, adapte cores, idioma, comportamento responsivo e acessibilidade ao portfólio. Troque conteúdo de demonstração por dados reais. Registre o local de uso e a origem aqui.
4. Evite duas implementações da mesma função no site. Antes de adicionar botão, seletor de idioma ou biblioteca de animação, verifique se um componente existente resolve a necessidade.

**Limpeza identificada:** `gsap` só é importado pelo `StaggeredMenu`, que está em teste. `cn` é usado por componentes Animate UI em uso e por dois itens shadcn/ui em teste, embora `src/lib/utils.ts` já forneça uma função `cn`. Nenhum dos dois pacotes deve ser removido isoladamente enquanto esses imports existirem.
