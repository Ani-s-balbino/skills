# Acessibilidade motora

Inclui limitação de mobilidade e coordenação, tremores, espasmos, dor, fadiga, lesões por esforço
repetitivo e uso de teclado alternativo, acionadores (switches), Switch Access, rastreamento
ocular, mouse de cabeça e controle por voz.

Compatibilidade com teclado é necessária, mas não prova, sozinha, que a interface funciona com
acionador, olhar ou voz. Cada método tem custos próprios.

## Critérios WCAG 2.2 principais

- 2.1.1 Teclado, A; 2.1.2 Sem Bloqueio do Teclado, A; 2.1.4 Atalhos de Tecla Única, A (atalhos de
  uma letra precisam poder ser desligados ou remapeados, ou só valer com foco no componente;
  importante para controle por voz).
- 2.4.3 Ordem do Foco, A; 2.4.7 Foco Visível, AA.
- 2.5.1 Gestos de Ponteiro, A: gestos com vários dedos ou trajetória têm alternativa de toque
  simples.
- 2.5.2 Cancelamento de Ponteiro, A.
- 2.5.3 Rótulo no Nome, A: o nome acessível contém o texto visível. Essencial para voz.
- 2.5.4 Atuação por Movimento, A: sacudir ou inclinar tem alternativa e pode ser desligado.
- 2.5.7 Movimentos de Arrastar, AA: arrastar tem alternativa de clique simples.
- 2.5.8 Tamanho do Alvo (Mínimo), AA: 24 por 24 px CSS ou espaçamento equivalente.
  2.5.5 Tamanho do Alvo (Aprimorado), AAA: 44 por 44 px.
- 2.2.1 Tempo Ajustável, A.
- 3.3.4 Prevenção de Erros, AA, e 3.3.7 Entrada Redundante, A.

## Práticas por método de entrada

**Teclado**
- Todo controle alcançável por Tab, na ordem visual e lógica, com foco visível de contraste 3:1.
- Link "Pular para o conteúdo principal" no início.
- Widgets compostos (abas, menus, grids) seguem o padrão APG: Tab entra e sai, setas navegam
  dentro (ver `padroes-componentes-apg.md`).

**Acionadores e Switch Access** (varredura item a item)
- Cada parada de foco custa tempo. Reduza elementos focáveis inúteis e ofereça atalhos de
  navegação (marcos, "pular para").
- Ordem de foco previsível é crítica.
- Evite ações que exigem manter pressionado ou pressionar duas teclas ao mesmo tempo.
- Sem tempos limite curtos, ou com opção de estender (2.2.1).

**Rastreamento ocular e mouse de cabeça**
- Alvos grandes e bem espaçados; a precisão do olhar é baixa.
- Nada que dependa só de hover: menus que abrem ao passar o ponteiro devem abrir também por
  clique. Atenção ao "toque de Midas": olhar não pode disparar ações destrutivas sem confirmação.
- Áreas neutras para descansar o olhar ou o cursor sem ativar nada.
- Evite gestos multitoque e arrastes precisos.

**Controle por voz** (Voice Access no Android, Controle por Voz da Apple, Dragon e Acesso por
Voz do Windows)
- A pessoa diz o que vê: "clicar Enviar". Se o `aria-label` for diferente do texto visível, o
  comando falha (2.5.3). Relatos na lista de discussão WebAIM confirmam isso com o Dragon.
- Ícones sem texto visível dificultam o comando: adicione rótulo visível ou tooltip persistente.
- Os produtos aceitam comandos diferentes (a11ysupport.io: o Voice Access não ativa elementos pelo
  papel); o ponto comum é o rótulo visível.

**Tremor, dor e fadiga**
- Alvos maiores que o mínimo da WCAG. Estudo da Universidade de Washington (Findlater et al., CHI
  2017) mostrou erros de toque três vezes maiores em pessoas com deficiência motora; recomendação
  de pesquisa, não norma.
- Deixe espaço não clicável para rolar em tela de toque sem ativar nada (Axess Lab).
- Reduza etapas, digitação e repetição: autocompletar, `autocomplete` correto nos campos (1.3.5),
  salvar progresso, não pedir o mesmo dado duas vezes.
- Desfazer e confirmar ações destrutivas.

## Como avaliar esforço

Para jornadas críticas, conte: número de paradas de Tab até a ação principal, número de etapas,
quantidade de texto digitado, gestos exigidos, tempo limite. Compare alternativas e documente.

## Testes

- Automatizado: Playwright com `page.keyboard` para percorrer a jornada só com teclado e
  verificar `document.activeElement` a cada passo; axe para `target-size` (regra WCAG 2.2,
  desativada por padrão no axe-core 4.14: ative com `withTags(['wcag22aa'])`).
- Manual: teclado completo; Controle por Voz ou Voice Access dizendo os rótulos visíveis;
  Switch Access no Android ou Controle Assistivo no iOS, quando disponível.
