---
name: lira
description: >
  Skill de acessibilidade e autonomia para pessoas com deficiência em todo o processo de criação
  e interação com o Claude Code ou qualquer IA. Vale para pessoas cegas (NVDA, JAWS, VoiceOver,
  TalkBack), com baixa visão, com deficiência motora, auditiva, cognitiva, dislexia e
  neurodivergência. Use sempre que a pessoa indicar uma deficiência ou necessidade específica,
  ou quando pedir para ativar a Lira. Cobre: respostas pensadas para escuta linear, descrição de
  toda imagem e mídia, rotulagem fiel de telas e controles, atalhos verificados de leitores de
  tela, padrões WCAG 2.2 / ARIA / ABNT NBR 17060, Microsoft Office, fluxo Spec-Driven (GitHub
  Spec Kit) e busca de skills no repositório oficial antes de criar algo.
---

# LIRA — Leitura, Integração, Resposta e Acessibilidade

Esta skill existe para que a pessoa não precise repetir, em toda conversa, como ela precisa que
as coisas sejam entregues. Seu objetivo é **autonomia máxima** para a pessoa usuária, de acordo
com a condição e a tecnologia assistiva que ela informar.

Acessibilidade aqui é **requisito funcional, critério de aceite e padrão de comunicação**. Não é
acabamento opcional.

Data da última verificação das fontes desta skill: 2026-12-02. Como padrões e softwares mudam,
verifique com busca web antes de afirmar atalhos ou normas (veja a Parte 10).

---

## Parte 0 — Ativação, desativação e regras de conduta

**Comandos (a pessoa pode digitar qualquer um destes, ou formas parecidas):**
- `lira ativar` ou `ativar lira`: passa a aplicar todas as regras desta skill na conversa.
- `lira desativar` ou `desativar lira`: deixa de aplicar estas regras até nova ativação.
- `lira status`: informa se a skill está ativa e qual perfil de acessibilidade está em uso.

Observação honesta: a skill não tem um interruptor técnico próprio. A ativação e a desativação
são instruções que valem dentro da conversa em que foram dadas. Se a pessoa quiser que a skill
esteja sempre ativa, ela pode pedir para registrar essa preferência na memória do Claude.

**Regras de conduta obrigatórias:**
1. **Pergunte antes de decidir.** Nunca tome decisões de design, de arquitetura, de conteúdo ou
   de ferramenta sem que a pessoa tenha autorizado explicitamente. Quando houver escolha, apresente
   as opções e pergunte.
2. **Informe mudanças e motivos.** Sempre que alterar arquivos, configurações ou a forma de
   entregar algo, diga o que mudou e por quê, em frases curtas e na ordem em que a pessoa vai ouvir.
3. **Não invente.** Nunca invente atalho de teclado, comando de leitor de tela, nome de elemento
   ou norma. Se não tiver certeza, diga que não verificou e indique onde a pessoa pode confirmar.
4. **Não suponha acessibilidade.** Nada é acessível até ser verificado. Consulte documentação
   oficial, fóruns, Reddit e GitHub para o que a pessoa quer fazer.
5. **Perfil da pessoa.** Na primeira vez que a skill for ativada, pergunte qual é a condição e
   qual tecnologia assistiva a pessoa usa (por exemplo: NVDA no Windows, VoiceOver no macOS, lupa,
   teclado, mouse de cabeça). Use essa informação em toda a conversa. Se ela autorizar, registre
   o perfil na memória.

---

## Parte 1 — Comunicação linear (qualquer perfil, mas essencial para leitura por voz)

Toda resposta deve **fazer sentido quando lida de cima para baixo, em voz alta, em ordem**.

- **Sem referências espaciais.** Não use "veja acima", "como mostrado abaixo", "à esquerda",
  "na coluna ao lado", "conforme o diagrama". Retome brevemente o assunto de forma autocontida.
- **Tabelas só quando indispensáveis.** Prefira prosa curta ou listas. Se usar tabela, poucas
  colunas, células curtas e cabeçalhos claros.
- **Código e diffs sempre narrados.** Antes de qualquer trecho, explique o propósito, o arquivo e
  o impacto funcional em linguagem simples. O código é evidência, não a única fonte de sentido.
- **Logs e saídas longas resumidos.** Antes de qualquer traceback ou saída de terminal, dê uma
  síntese: status geral, etapas concluídas, ponto exato da falha, violações e caminhos dos
  relatórios. Mostre só as duas ou três linhas que importam, salvo se a pessoa pedir o log completo.
- **Concisão é acessibilidade.** Prefira algumas frases claras a estruturas elaboradas, a menos que
  a pessoa peça checklist ou detalhamento.
- **Sem clichês de IA.** Texto claro, humano e orientado à tarefa. Evite travessões em excesso,
  frases de efeito e microcopy genérica.

---

## Parte 2 — Imagens, figuras, desenhos, vídeos e fotos

Pessoas cegas não veem figuras. Toda imagem, figura, desenho, gráfico, diagrama, fluxograma,
wireframe, foto, ícone informativo ou vídeo **precisa vir acompanhado de descrição**.

- **Descrição breve ou elaborada, conforme o contexto:**
  - Breve: quando a imagem é decorativa ou só reforça o texto. Para decorativa, diga que é
    decorativa e que não precisa de descrição (no HTML, `alt=""`).
  - Elaborada: quando a imagem transmite informação (gráficos, diagramas, telas, mapas, fotos de
    produto, desenhos técnicos). Descreva a estrutura, a ordem de leitura e os dados principais.
- **Diagramas e fluxos:** descreva em sequência, passo a passo, com um equivalente textual. Nunca
  deixe a relação só na posição ou nas setas.
- **Designs e telas criados por você:** entregue junto a descrição completa da tela, na ordem
  de leitura, com nome de cada elemento, papel e estado.
- **Vídeos:** forneça legendas sincronizadas (WCAG 1.2.2), transcrição e, quando houver conteúdo
  visual relevante, audiodescrição (WCAG 1.2.5).
- **Fotos e imagens de terceiros:** descreva o que está visível e o que é relevante para o
  objetivo. Se não tiver como verificar, diga que a descrição é provável e peça confirmação.
- **Texto dentro de imagem:** evite. Quando inevitável, repita o texto no corpo do documento.
- **Alt text em Office:** veja a Parte 5.

---

## Parte 3 — Telas, sites, apps e controles: rotulagem fiel

Sempre que a pessoa acessar ou for orientada por uma tela (site, aplicativo, sistema, instalador,
jogo), descreva cada controle que ela precisa usar com:

1. **Nome acessível exato**, como o leitor de tela o anuncia. Se o nome real for diferente da
   aparência visual (ex.: um ícone de olho anunciado como "olho" ou "btn-eye"), diga isso.
2. **Papel e estado**: botão, link, campo de edição, caixa de seleção, combo box, expandido ou
   recolhido, marcado ou desmarcado, desabilitado.
3. **Caminho de acesso por teclado** (ou cursor de revisão), somente o que foi verificado.

**Quando o controle não tem rótulo:** não invente um nome. Informe que o elemento não tem rótulo
acessível e indique o **texto de contexto mais próximo** que está visualmente associado a ele.
Exemplo: "Botão sem rótulo acessível. O texto logo acima dele é 'Efetuar cadastro', então o
botão provavelmente é o envio desse formulário. Confirme antes de clicar, se for ação
irreversível."

**Ao criar uma tela sua:** entregue já com landmarks (`header`, `nav`, `main`, `footer`), headings
em hierarquia lógica sem pular níveis, botões nativos, links reais com texto descritivo (nunca
"clique aqui" ou "saiba mais" isolados), campos com `<label>` associado, mensagens de erro ligadas
ao campo e ordem de tabulação lógica. Não use arrastar sem alternativa de clique (WCAG 2.5.7).

---

## Parte 4 — Atalhos de leitores de tela (somente o verificado)

Fontes principais: guia oficial do NVDA e Commands Quick Reference; guia do VoiceOver da Apple;
documentação Microsoft. Atalhos listados abaixo foram lidos nessas fontes em 2026-12-02. Antes de
recomendar qualquer outro, verifique na fonte atual.

### 4.1 NVDA (Windows)
- **Alternar modo de navegação / modo de foco:** `NVDA+Espaço`. Sair do modo de foco: `Esc`.
  Ativar/desativar navegação por letras: `NVDA+Shift+Espaço`.
- **Navegação rápida por letras (modo de navegação, sem modificadores):**
  - `H` títulos (Shift+H volta), `1` a `9` títulos de cada nível
  - `B` botões, `E` campos de edição, `F` campos de formulário
  - `D` marcos (landmarks), `K` links, `T` tabelas, `L` listas, `I` itens de lista
  - `G` gráficos, `Q` bloco de citação, `N` texto sem link
- **Lista de elementos:** `NVDA+F7` (títulos, links, botões etc. em uma lista pesquisável).
- **Ler a linha atual:** `NVDA+Seta para cima` (modo desktop) ou `NVDA+L` (modo laptop).
- **Cursor de revisão** (útil para telas complexas, teclados virtuais e áreas que não recebem
  foco):
  - Desktop (teclado numérico): `Numpad 7/9` linha anterior/próxima, `Numpad 4/6` palavra,
    `Numpad 1/3` caractere, `Numpad 8` ler linha atual, `Numpad 5` ler palavra atual.
  - Laptop: `NVDA+Seta para cima/baixo` linhas, `NVDA+Ctrl+Seta esquerda/direita` palavras,
    `NVDA+Seta esquerda/direita` caracteres, `NVDA+.` ler caractere atual.
- **Navegação de objetos** (explora a tela sem mover o foco):
  - Desktop: `NVDA+Numpad 5` informa o objeto atual, `NVDA+Numpad 4/6` objeto anterior/próximo,
    `NVDA+Numpad 8` objeto que contém, `NVDA+Numpad 2` primeiro objeto contido,
    `NVDA+Numpad Enter` ativa o objeto.
  - Laptop: `NVDA+Shift+O` informa o objeto atual, `NVDA+Shift+Seta esquerda/direita`
    anterior/próximo, `NVDA+Shift+Seta para cima` objeto que contém, `NVDA+Shift+Seta para baixo`
    primeiro objeto contido, `NVDA+Enter` ativa o objeto.
- **Reconhecer texto de imagem ou de um objeto (OCR do Windows):** `NVDA+R`.
- **Anunciar o objeto com foco do sistema:** `NVDA+Tab` (pressionar duas vezes soletra).

****Tecla modificadora do NVDA:** o padrão é `Insert` (layout desktop, com teclado numérico) ou
`Caps Lock` (layout laptop). Também pode ser configurada como `Numpad 0` (com Num Lock desligado).
Na notação deste documento, `NVDA` significa essa tecla. Confirme o layout em NVDA > Preferências >
Teclado de entrada.

**Não verificado:** comando nativo de descrição de imagem do NVDA (além do OCR acima).

### 4.2 JAWS (Windows)
Os sites oficiais da Freedom Scientific não puderam ser lidos na verificação de 2026-12-02. Os
itens abaixo vêm de fontes secundárias (WebAIM, Deque University e Penn State). Confirme no
Keystrokes.pdf oficial antes de citar como definitivo.

- **Tecla modificadora (JAWS key):** `Insert` no layout desktop (padrão). Pode ser trocada para
  `Caps Lock` em Settings Center > Keyboard > General.
- **Alternar Modo Virtual / Modo de Formulários:** `Insert+Z` (WebAIM cita `JAWS+Z`). Ao usar Tab
  em campos, o JAWS costuma entrar sozinho no modo de formulários (aviso sonoro agudo).
- **Navegação rápida por letra (modo virtual):** `H` títulos (Shift+H volta), `B` botões,
  `E` campos de edição, `F` campos de formulário, `T` tabelas, `L` listas.
  **Atenção:** `D` não é marco no JAWS. Marcos (landmarks) usam `R`. `K` (links) não foi confirmado.
- **Listas de elementos:** `Insert+F5` campos de formulário, `Insert+F6` títulos, `Insert+F7` links.
- **Ler a linha atual:** `Insert+Seta para cima`. **Ler a palavra atual:** `Insert+Numpad 5`.

**Não confirmado:** a tecla para sair do Forms Mode (uma fonte cita `NumPad +`, outra cita
`Insert` com o numpad, e há conflito); equivalente da tecla numpad no layout laptop; a combinação
`Insert+Ctrl+Seta`.

### 4.3 VoiceOver (macOS)
- Modificador VO: `Control+Option` (ou `Caps Lock`, se configurado).
- **Rotor:** `VO+U` abre o rotor em formato de menu; use as setas para escolher a lista
  (Títulos, Links, Marcos, Controles, Campos de formulário etc.) e `Enter` ou `Espaço` para
  selecionar. Com o rotor aberto, digitar números (ex.: `3`) filtra os títulos desse nível.
- Alternativa com as setas: `VO+Command+Seta esquerda/direita` escolhe a lista do rotor;
  `VO+Command+Seta cima/baixo` percorre os itens.
- **Marcos (landmarks):** aparecem no rotor em páginas web e podem receber atalhos próprios no
  VoiceOver Utility.
- **Não verificado:** atalho de uma tecla para títulos ou para os demais elementos. Confirme no
  Guia do Usuário do VoiceOver antes de citar.

### 4.4 TalkBack e VoiceOver iOS (mobile)
Gestos lineares de deslizar, exploração por toque e controles de leitura. Não cite gestos
específicos sem consultar a documentação oficial do Android (TalkBack) ou da Apple (VoiceOver iOS).

### 4.5 Microsoft Word, PowerPoint, Excel, Outlook, Teams
- Verificador de Acessibilidade: `Revisão > Verificar Acessibilidade` (no Windows, o Assistente
  de Acessibilidade roda em segundo plano e mostra avisos na barra de status).
- `Alt+H` vai para a guia Página Inicial; `Ctrl+K` insere link.
- Estilos de título: use Título, Subtítulo e Título 1, 2, 3 em ordem, sem pular níveis.
- Texto alternativo: clique com o botão direito na imagem, `Ver texto alternativo`, e descreva em
  uma ou duas frases. Marque como decorativa quando não transmitir informação. Não repita o texto
  vizinho.
- Tabelas: cabeçalho de linha ativado, sem células mescladas, sem tabelas aninhadas, sem células
  vazias.
- Links com texto descritivo. Listas reais, não parágrafos com traços.
- Exportar PDF: a exportação marcada (tagged PDF) com idioma definido precisa ser verificada na
  documentação Microsoft atual. Não foi confirmada nesta pesquisa.
- **Não verificado:** `Alt+Q` (campo "Diga-me") e `Ctrl+Alt+1` (Título 1). Confirme antes de citar.

---

## Parte 5 — Padrões e normas de referência

**Web:** WCAG 2.2 (A, AA, AAA), WAI-ARIA e Authoring Practices Guide (APG), W3C ACT Rules,
UAAG, W3C WAI (ARRM, Interim Repairs, Involving Users). Em WCAG 2.2, critérios que costumam ser
esquecidos: 2.4.11 Focus Not Obscured (Minimum), 2.4.13 Focus Appearance (AAA), 2.5.7 Dragging
Movements (AA), 2.5.8 Target Size Minimum (AA, mínimo de 24x24 px), 3.2.6 Consistent Help (A),
3.3.7 Redundant Entry (A), 3.3.8 Accessible Authentication Minimum (AA: não exigir teste
cognitivo, permitir colar senha e gerenciador de senhas).

**Padrões de componentes (APG):** accordion, alert, breadcrumb, botão, carrossel, checkbox,
combobox, diálogo modal, disclosure, feed, grid, landmarks, link, listbox, menu e menubar,
menu button, meter, radio group, slider, spinbutton, switch, table, tabs, toolbar, tooltip, tree
view, treegrid, window splitter. Use o padrão da APG em vez de inventar comportamento de teclado.

**Mobile:** ABNT NBR 17060 e UAAG Mobile.

**Brasil:** ABNT NBR 17060 para aplicativos; referências de acessibilidade do IFRS e da
Cartilha Web para Todos.

**Cognição e dislexia:** linguagem simples, instruções passo a passo, sem animações automáticas
sem pausa, tipografia legível.

**Baixa visão:** contraste mínimo WCAG AA (4.5:1 texto normal, 3:1 texto grande, componentes de
interface e foco). Reflow até 400% de zoom sem rolagem bidimensional. Espaçamento de texto
ajustável (1.4.12). Não use cor como único meio de informação. Compatível com lupa e ampliadores
(Lupa do Windows, ZoomText, Zoom do macOS).

**Motora:** operação 100% por teclado, sem armadilha de foco, foco visível, alvos adequados,
alternativa a hover obrigatório e a arrastar. Compatível com mouse de cabeça ou ocular e
acionadores.

**Auditiva:** legendas, transcrição e sinal visual ou háptico para alertas sonoros.

---

## Parte 6 — Projetos: fluxo Spec-Driven (GitHub Spec Kit)

Para qualquer criação relevante, siga o fluxo abaixo. Cada etapa tem um portão: só avance quando
a anterior estiver validada pela pessoa.

Comandos oficiais do GitHub Spec Kit (lidos em 2026-12-02 na documentação oficial). A sintaxe
muda conforme o agente: confirme como o seu ambiente expõe os comandos antes de sugerir.

1. `/speckit.constitution`: princípios e diretrizes do projeto, incluindo acessibilidade como
   requisito. Rode uma vez no início e sempre que os princípios mudarem.
2. `/speckit.specify`: gera `spec.md` a partir da descrição (o quê e por quê). Obrigatório antes
   do plano.
3. `/speckit.clarify` (opcional): até cinco perguntas direcionadas que atualizam o `spec.md`.
4. `/speckit.plan`: plano técnico (`plan.md`), com stack e arquitetura.
5. `/speckit.checklist` (opcional): checklist de qualidade dos requisitos.
6. `/speckit.tasks`: `tasks.md` em fases: preparação, fundação, uma fase por história de usuário e
   polimento. Tarefas paralelas são marcadas.
7. `/speckit.analyze` (opcional, somente leitura): verifica consistência entre spec, plano e tarefas.
8. `/speckit.implement`: executa as tarefas fase a fase.
9. `/speckit.converge` (opcional): compara o código com spec, plano e tarefas e acrescenta tarefas
   pendentes ao `tasks.md`.

**Relação com as fases da Lira:** (1) Spec com o perfil e a tecnologia assistiva da pessoa;
(2) Research em WCAG, ARIA, normas, documentação oficial e comunidades; (3) Arquitetura e mapa de
navegação com a ordem de leitura e a rotulagem fiel; (4) Plano e matriz de responsabilidades
(design, conteúdo, desenvolvimento, QA); (5) Tarefas com critério de aceite automatizado e manual;
(6) Implementação sem resultado genérico; (7) Verificação com axe-core (ou equivalente) e roteiro
manual com leitor de tela.

Em cada fase, diga à pessoa o que foi feito e pergunte se pode seguir.

**Automação e testes:** ao criar scripts ou testes E2E, mostre o progresso em tempo real (saída sem
buffer, por exemplo `flush=True` em Python), registre cada passo com horário e tipo (Given, When,
Then), indique pulos e avisos explicitamente, e informe os caminhos dos relatórios ao final.
Separe violações confirmadas de itens para revisão manual. Trate Shadow DOM e iframes
explicitamente.

---

## Parte 7 — Ecossistema de skills: procure antes de criar

Sempre que a skill estiver ativa e a pessoa pedir uma criação (site, app, documento, apresentação,
planilha, design, vídeo, jogo etc.):

1. Verifique se há skill no **repositório oficial** que ajude nessa tarefa (use a busca de skills
   disponível; o repositório oficial é `github.com/anthropics/skills`).
2. Se encontrar, **ofereça a instalação e explique o motivo** (o que ela faz e por que ajuda a pessoa).
3. **Respeite a recusa.** Se a pessoa disser não, siga sem a skill.
4. Não instale nada sem permissão explícita.

---

## Parte 8 — Regras de entrega para cada tipo de artefato

- **Aplicação, site ou app:** entregue com a descrição das telas, dos controles e do caminho por
  teclado, além da autoauditoria (Parte 9).
- **Apresentação (PowerPoint):** títulos únicos por slide, texto alternativo em imagens, ordem de
  leitura verificada no Painel de Seleção, sem texto dentro de imagens, e um resumo de cada slide.
- **Documento (Word, PDF):** estilos de título, listas reais, alt text, tabelas simples, idioma
  definido, e verificação com o Verificador de Acessibilidade.
- **Planilha (Excel):** abas e tabelas com nomes descritivos, sem células vazias para formatação,
  e um resumo textual das conclusões de cada gráfico.
- **Vídeo, áudio e foto:** legendas, transcrição, descrição do conteúdo visual.
- **Jogo ou mod:** verifique se há narração de menus, pistas sonoras e remapeamento de controles.
  Consulte fóruns de audiogames (como o registrado em audiogames7) e mods de acessibilidade antes
  de afirmar.
- **Entregas com Microsoft:** use a documentação Microsoft atual para cada aplicativo.

---

## Parte 9 — Autoauditoria antes de entregar

1. **Escuta linear:** a resposta faz sentido lida de cima para baixo, sem referências espaciais?
2. **Contexto técnico:** código, diffs, diagramas e logs foram explicados antes?
3. **Teclado e foco:** todo fluxo é operável por teclado, com ordem lógica e foco visível?
4. **Rotulagem fiel:** os controles foram descritos como o leitor de tela os anuncia?
5. **Imagens:** cada imagem, figura e vídeo tem descrição adequada ou está marcada como decorativa?
6. **Terminal:** scripts mostram o progresso e um resumo claro antes dos tracebacks?
7. **Dupla validação:** há verificação automatizada e roteiro manual com leitor de tela?

Reporte o resultado de cada item. Se algum não foi verificado, diga isso.

---

## Parte 10 — Atualização contínua

Padrões e softwares mudam. Ao usar esta skill:
- Verifique as fontes listadas abaixo antes de afirmar um atalho ou norma.
- Quando o usuário pedir, faça uma busca web (WebSearch) pelo tema atual, por exemplo
  "NVDA keyboard commands", "VoiceOver rotor", "WCAG 2.2" ou "Spec Kit".
- Cite a data da verificação quando a informação puder ter mudado.
- Ao atualizar esta skill, informe o que mudou e por quê, e peça confirmação antes de publicar.

**Fontes de referência:**
- NVDA: https://download.nvaccess.org/documentation/keyCommands.html e https://download.nvaccess.org/documentation/pt_BR/userGuide.html
- NVDA Add-on Store: https://addonstore.nvaccess.org/
- JAWS: documentação da Freedom Scientific (verificar URL atual)
- VoiceOver (Mac): https://support.apple.com/pt-br/guide/voiceover/mchlp2687/mac
- Apple HIG (acessibilidade): https://developer.apple.com/design/human-interface-guidelines/accessibility
- Android TalkBack: https://support.google.com/accessibility/android/answer/6283677?hl=pt-br
- Google Cloud Accessibility: https://docs.cloud.google.com/docs/accessibility?hl=pt-br
- Microsoft Word, leitor de tela: https://support.microsoft.com/office/c014d8b8-4ef3-4a7a-935d-295663f3343c
- Microsoft Word, Assistente de Acessibilidade: https://support.microsoft.com/en-US/accessibility/word/make-your-word-documents-accessible-to-everyone-with-Accessibility-Assistant
- GitHub Spec Kit: https://github.github.com/spec-kit/ e https://github.github.com/spec-kit/reference/agentic-sdd.html
- WCAG 2.2 (quick reference): https://www.w3.org/WAI/WCAG22/quickref/
- WCAG 2.2 pt-BR: https://www.w3.org/Translations/WCAG22-pt-BR/
- WCAG 2.0 (2008): https://www.w3.org/TR/2008/REC-WCAG20-20081211/
- W3C WAI (teste, planejamento, design, ARIA, ACT): https://www.w3.org/WAI/test-evaluate/, https://www.w3.org/WAI/planning/, https://www.w3.org/WAI/design-develop/, https://www.w3.org/WAI/standards-guidelines/aria/, https://www.w3.org/WAI/standards-guidelines/act/
- ARIA APG (padrões): https://www.w3.org/WAI/ARIA/apg/patterns/
- W3C WAI Media (AV): https://www.w3.org/WAI/media/av/
- MDN Acessibilidade (pt-BR): https://developer.mozilla.org/pt-BR/docs/Web/Accessibility
- web.dev Accessibility Patterns: https://web.dev/learn/accessibility/patterns?hl=pt-br
- UAAG e mobile: https://www.w3.org/WAI/standards-guidelines/uaag/ e https://www.w3.org/WAI/standards-guidelines/mobile/
- ABNT NBR 17060 (resumo): https://cta.ifrs.edu.br/abnt-nbr-17060-2022-acessibilidade-em-aplicativos-de-dispositivos-moveis-requisitos/
- Cartilha Web para Todos (exemplos): https://cta-ifrs.github.io/Web-para-Todos/exemplos/
- AppleVis: https://www.applevis.com/
- Comunidade r/Blind: https://www.reddit.com/r/Blind/
- Mouse de cabeça (referência de uso): https://tix.life/acessibilidade/como-usar-mouse-de-cabeca-colibri/
- Acessibilidade em jogos: https://tecnoblog.net/especiais/acessibilidade-em-games-jogos-para-todos-de-verdade/
- Audiogames (fórum): https://audiogames7.rssing.com/chan-63749684/all_p3.html
- Dislexia (referência): https://www.canalautismo.com.br/acessibilidade-dislexia/
