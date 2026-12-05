# Padrões de componentes (ARIA Authoring Practices Guide)

Fonte: W3C, ARIA Authoring Practices Guide, padrões em https://www.w3.org/WAI/ARIA/apg/patterns/.
O APG é orientação não normativa. Não invente comportamento de teclado; quando houver dúvida,
abra a página do padrão e siga o exemplo. Antes de construir, verifique se existe elemento nativo
ou componente acessível já testado no design system do projeto.

Resumo do comportamento de teclado esperado. Confirme detalhes na página do padrão.

## Navegação e estrutura

- **Breadcrumb:** `nav` com `aria-label="Trilha de navegação"`, lista ordenada de links,
  `aria-current="page"` no último item.
- **Landmarks:** ver `html-semantico-e-aria.md`.
- **Link:** `<a href>`; Enter ativa.
- **Paginação:** `nav` com `aria-label`, links ou botões com nome completo ("Página 3"),
  `aria-current="page"` na atual. Não é padrão APG formal; use semântica de navegação.

## Botões e alternâncias

- **Button:** Enter e Espaço ativam. Botão de alternância usa `aria-pressed`.
- **Switch:** `role="switch"` com `aria-checked`; Espaço alterna (Enter opcional). Considere
  checkbox nativo.
- **Checkbox:** nativo; Espaço marca. Estado misto usa `aria-checked="mixed"`.
- **Radio group:** nativo com `fieldset`; setas movem e selecionam; Tab entra e sai do grupo.

## Revelação

- **Disclosure:** botão com `aria-expanded`; Enter e Espaço alternam. `details`/`summary` nativos
  servem.
- **Accordion:** cada cabeçalho é um botão dentro de um elemento de título, com `aria-expanded` e
  `aria-controls`; Enter e Espaço alternam; setas entre cabeçalhos são opcionais.
- **Tabs:** `tablist`, `tab`, `tabpanel`; setas esquerda e direita movem entre abas; Home e End
  vão para a primeira e a última; Tab vai da aba ativa para o painel. Ativação automática ou
  manual (Enter ou Espaço) conforme o custo de carregar o painel.
- **Tooltip:** aparece no foco e no hover, some com Esc, não contém elementos interativos
  (WCAG 1.4.13). Para conteúdo interativo, use disclosure ou diálogo não modal.

## Diálogos

- **Dialog (modal):** foco vai para dentro ao abrir (primeiro elemento útil ou o título); Tab e
  Shift+Tab ficam presos dentro; Esc fecha; ao fechar, o foco volta a quem abriu;
  `aria-modal="true"`, `aria-labelledby` no título. Conteúdo de fundo inerte (`inert` ou
  `<dialog>` com `showModal()`).
- **Alert dialog:** igual, com `role="alertdialog"` e `aria-describedby` na mensagem; para
  confirmações destrutivas.
- **Alert:** `role="alert"`, sem mover o foco.

## Menus e seleção

- **Menu button e menu:** botão com `aria-haspopup="menu"` e `aria-expanded`; Enter, Espaço ou
  Seta para baixo abrem e focam o primeiro item; setas navegam; Esc fecha e volta ao botão.
  Menus de ação (`role="menu"`) não são navegação de site; para navegação, use lista de links com
  disclosure.
- **Menubar:** padrão de aplicação desktop; raramente adequado a sites.
- **Listbox:** setas movem; seleção única ou múltipla conforme o padrão; `aria-selected`.
- **Combobox e autocomplete:** campo com `role="combobox"`, `aria-expanded`, `aria-controls` e
  `aria-activedescendant` apontando para a opção ativa; Seta para baixo abre e navega; Enter
  aceita; Esc fecha; anuncie a quantidade de resultados com região de status. Combobox é um dos
  componentes com mais diferenças entre leitores: teste em mais de uma combinação.

## Valores

- **Slider:** `role="slider"` ou `input type="range"`; setas mudam um passo; Page Up e Page Down
  mudam passos maiores; Home e End vão aos extremos; `aria-valuetext` quando o número sozinho não
  basta ("3 de 5 estrelas"). Ofereça campo numérico como alternativa ao arrasto (WCAG 2.5.7).
- **Spinbutton:** setas para cima e para baixo; aceita digitação.
- **Meter:** `meter` nativo ou `role="meter"`, com valor textual.

## Dados

- **Table:** tabela HTML nativa (ver `tabelas-e-dados.md`).
- **Grid:** só para dados interativos tipo planilha; setas entre células, Home, End, Ctrl+Home,
  Ctrl+End; Tab sai do grid.
- **Treeview:** setas para cima e para baixo entre itens; direita expande ou entra; esquerda
  recolhe ou sobe; `aria-expanded` nos nós com filhos.
- **Treegrid:** combina grid e árvore; complexo, use só se necessário.

## Outros

- **Carrossel:** não girar sozinho, ou ter botão de pausa visível e primeiro na ordem de foco;
  botões anterior e próximo nomeados; cada slide com `role="group"` e
  `aria-roledescription="slide"` e rótulo ("3 de 5"); ao pausar, região viva desligada.
- **Toolbar:** `role="toolbar"`; Tab entra num único ponto, setas movem entre os controles.
- **Feed:** `role="feed"` para listas que carregam mais ao rolar; Page Down e Page Up entre
  artigos. Ofereça também botão "Carregar mais" e evite rolagem infinita sem fim.
- **Window splitter:** setas redimensionam; Enter recolhe e restaura.

## Contrato de cada componente

Ver `arquitetura-design-systems.md`, seção 2.
