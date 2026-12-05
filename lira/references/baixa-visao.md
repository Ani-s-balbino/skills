# Baixa visão, daltonismo e sensibilidade à luz

Baixa visão não se resolve só aumentando a fonte. Pessoas com baixa visão usam ampliação do
sistema, zoom do navegador, alto contraste, modo escuro, cores personalizadas, leitores de tela e
combinações disso.

Dados de uso (WebAIM, Survey of Users with Low Vision #2, 2018, 248 respostas; pesquisa, não
norma): 48,4% usam ampliação do sistema e 44% o zoom do navegador; 17,9% ampliam 400% ou mais;
51,4% usam algum modo de alto contraste, e destes 71,2% preferem texto claro sobre fundo escuro;
61,3% relatam sensibilidade à luz; 45,2% também usam leitor de tela com frequência.

## Critérios WCAG 2.2 principais

- 1.4.3 Contraste (Mínimo), AA: 4,5:1 texto normal; 3:1 texto grande (18 pt, ou 14 pt negrito).
- 1.4.11 Contraste Não Textual, AA: 3:1 para bordas de campos, ícones informativos, estados de
  foco e partes de gráficos necessárias ao entendimento.
- 1.4.1 Uso de Cor, A: cor nunca é o único meio de informação.
- 1.4.4 Redimensionar Texto, AA: texto a 200% sem perda de conteúdo ou função.
- 1.4.10 Refluxo (Reflow), AA: em largura equivalente a 320 px CSS (400% de zoom em tela de
  1280 px), sem rolagem em duas direções, exceto conteúdo que precise de duas dimensões, como
  tabelas de dados e mapas.
- 1.4.12 Espaçamento de Texto, AA: o conteúdo continua funcionando com altura de linha 1,5,
  espaço entre parágrafos 2 vezes o tamanho da fonte, espaçamento entre letras 0,12 e entre
  palavras 0,16.
- 1.4.13 Conteúdo em Hover ou Foco, AA: tooltips dispensáveis, que permanecem enquanto o ponteiro
  está sobre eles, e persistentes.
- 2.4.7 Foco Visível, AA; 2.4.11 Foco Não Obscurecido (Mínimo), AA; 2.4.13 Aparência do Foco, AAA.
- 1.3.4 Orientação, AA: não travar em retrato ou paisagem.

## Práticas

**Ampliação e reflow**
- Layout fluido, unidades relativas (`rem`, `%`, `ch`), sem largura fixa no texto.
- Teste em 200% e 400% de zoom. Com lupa, só uma pequena parte da tela aparece; sem reflow, a
  pessoa rola na horizontal a cada linha e perde o ponto de leitura (TPGi).
- Mensagens e ações relacionadas perto umas das outras: um aviso no canto oposto ao campo não é
  visto com ampliação.
- Tabelas largas: rolagem horizontal dentro de um contêiner com foco e rótulo, não da página
  inteira.

**Contraste e cores**
- Respeite `prefers-contrast` e `forced-colors` (modo de alto contraste do Windows). Em
  `forced-colors: active`, use cores do sistema (`CanvasText`, `ButtonText`, `Highlight`) e não
  dependa de `background-image` para ícones essenciais.
- Ofereça modo escuro respeitando `prefers-color-scheme`, mas verifique contraste nos dois temas.
- Daltonismo: combine cor com texto, ícone, padrão ou posição rotulada. Em gráficos, use rótulos
  diretos e texturas, não só legenda colorida.

**Sensibilidade à luz**
- Evite grandes áreas brancas puras em modo escuro e fundos que piscam.
- Permita reduzir brilho percebido com tema escuro e evite branco puro sobre preto puro em textos
  longos, que pode gerar halo para algumas pessoas (preferência individual: ofereça opção).

**Combinação com leitor de tela**
- Ampliador e leitor juntos (ZoomText Fusion, Lupa do Windows com Narrador, Zoom do macOS com
  VoiceOver): o foco visual precisa acompanhar o foco de teclado, então foco visível e rolagem
  para o elemento focado são obrigatórios.

## Ferramentas para verificar

- Contraste: Colour Contrast Analyser (TPGi), DevTools do Chrome, axe-core (regra
  `color-contrast`).
- Reflow: janela do navegador em 1280 px com zoom de 400%, ou viewport de 320 px.
- Espaçamento: bookmarklet de text spacing ou CSS de teste.
- Alto contraste: emulação de `forced-colors` no DevTools do Chrome ou Edge.
- Playwright: `page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce', forcedColors:
  'active' })` e `page.setViewportSize({ width: 320, height: 800 })`.

## Ferramentas de ampliação

Lupa do Windows, ZoomText e Fusion (Freedom Scientific), Zoom do macOS e iOS, Ampliação do
Android. Não cite atalhos dessas ferramentas sem verificar a documentação da versão.
