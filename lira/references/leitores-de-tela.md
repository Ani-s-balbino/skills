# Leitores de tela, Braille, OCR e descrição de imagem

Verificado em 2026-12-05. Regra: nunca cite atalho sem dizer o leitor, a versão, o sistema, o
layout (desktop ou laptop) e a fonte. Não misture comandos de desktop, laptop e mobile. Se o
comando que a pessoa precisa não estiver aqui, diga que não foi verificado e indique a fonte.

## Sumário
1. NVDA (Windows)
2. JAWS (Windows)
3. Narrador (Windows)
4. VoiceOver (macOS)
5. VoiceOver (iOS e iPadOS)
6. TalkBack (Android)
7. Linhas Braille
8. OCR e descrição de imagem por IA
9. Como orientar uma pessoa numa interface

---

## 1. NVDA

Fonte: NV Access, "NVDA 2026.3.2 Commands Quick Reference"
(https://download.nvaccess.org/documentation/keyCommands.html) e Guia do Usuário 2026.3.2
(https://download.nvaccess.org/documentation/pt_BR/userGuide.html).

**Tecla NVDA:** por padrão `Insert` (também `Insert` do teclado numérico); no layout laptop,
`Caps Lock` pode ser configurado como tecla NVDA. Nesta lista, "NVDA" significa essa tecla.
Confirme o layout em NVDA, Preferências, Configurações, Teclado.

**Modos**
- Alternar modo de navegação e modo de foco: `NVDA+Espaço`. Sair do modo de foco: `Esc`.
- Ligar ou desligar a navegação por letra única: `NVDA+Shift+Espaço`.

**Navegação por letra única (modo de navegação; Shift volta ao anterior)**
- `H` título; `1` a `9` título do nível correspondente
- `D` marco (landmark)
- `K` link; `U` link não visitado; `V` link visitado
- `B` botão; `E` campo de edição; `F` campo de formulário
- `C` caixa de combinação; `X` caixa de seleção; `R` botão de opção
- `T` tabela; `L` lista; `I` item de lista
- `G` gráfico; `M` quadro (frame); `Q` citação em bloco; `O` objeto incorporado
- `S` separador; `N` texto que não é link

**Listas e leitura**
- Lista de elementos (links, títulos, marcos, campos, botões): `NVDA+F7`.
- Ler linha atual: desktop `NVDA+Seta para cima`; laptop `NVDA+L`.
- Dizer tudo (ler a partir do cursor): desktop `NVDA+Seta para baixo`; laptop `NVDA+A`.
- Anunciar formatação no cursor: `NVDA+F`.

**Tabelas (mesmo comando nos dois layouts)**
- Coluna anterior ou próxima: `Ctrl+Alt+Seta esquerda` ou `Ctrl+Alt+Seta direita`.
- Linha anterior ou próxima: `Ctrl+Alt+Seta para cima` ou `Ctrl+Alt+Seta para baixo`.
- Primeira ou última coluna: `Ctrl+Alt+Home` ou `Ctrl+Alt+End`.
- Primeira ou última linha: `Ctrl+Alt+Page Up` ou `Ctrl+Alt+Page Down`.

**Cursor de revisão e navegação de objetos** (explorar sem mover o foco)
- Desktop: `Numpad 7` e `Numpad 9` linha anterior e próxima; `Numpad 4` e `Numpad 6` palavra;
  `Numpad 1` e `Numpad 3` caractere; `Numpad 8` linha atual; `Numpad 5` palavra atual.
- Laptop: `NVDA+Seta para cima` e `NVDA+Seta para baixo` linhas; `NVDA+Ctrl+Seta esquerda` e
  `NVDA+Ctrl+Seta direita` palavras; `NVDA+Seta esquerda` e `NVDA+Seta direita` caracteres.
- Objetos, desktop: `NVDA+Numpad 5` objeto atual; `NVDA+Numpad 4` e `NVDA+Numpad 6` anterior e
  próximo; `NVDA+Numpad 8` objeto pai; `NVDA+Numpad 2` primeiro filho; `NVDA+Numpad Enter` ativa.
- Objetos, laptop: `NVDA+Shift+O` objeto atual; `NVDA+Shift+Seta esquerda` e
  `NVDA+Shift+Seta direita` anterior e próximo; `NVDA+Shift+Seta para cima` pai;
  `NVDA+Shift+Seta para baixo` primeiro filho; `NVDA+Enter` ativa.

**Outros**
- Reconhecimento de texto (OCR do Windows) no objeto atual: `NVDA+R`.
- Cortina de tela (apaga a tela para privacidade): `NVDA+Ctrl+Esc`.
- Anunciar o objeto com foco: `NVDA+Tab`.

**Não verificado:** descrição nativa de imagem por IA no NVDA e o atalho do Visualizador de Fala.
Existem complementos de terceiros para descrição por IA; relatos de janeiro de 2026 na lista
nvda-users dizem que o AI Content Describer parou de funcionar e citam alternativas (Vision
Assistant Pro, CloudVision). Isso é relato comunitário, não documentação oficial.

## 2. JAWS

O site da Freedom Scientific recusa leitura automatizada. A fonte usada é secundária e antiga:
WebAIM, "JAWS Keyboard Shortcuts", atualizada em 23/12/2020
(https://webaim.org/resources/shortcuts/jaws). Avise a pessoa disso e recomende confirmar no
menu Ajuda do JAWS ou em https://www.freedomscientific.com/training/jaws/hotkeys/.

- Tecla JAWS: `Insert` por padrão no layout desktop; pode ser configurada como `Caps Lock`.
- Modo de formulários: `Enter` num campo para entrar; WebAIM cita a tecla `+` do teclado
  numérico para sair (há divergência entre fontes; confirme).
- Letra única: `H` título; `1` a `6` níveis; `R` região (marco); `Q` conteúdo principal; `T`
  tabela; `L` lista; `I` item de lista; `F` campo de formulário; `B` botão; `U` link não
  visitado; `V` link visitado. Atenção: no JAWS, `R` é região, não botão de opção como no NVDA.
- Listas: `JAWS+F3` links; `JAWS+F5` campos de formulário; `JAWS+F6` títulos; `JAWS+F9` quadros.
- Tabelas: `Ctrl+Alt+setas` célula vizinha; `Ctrl+Alt+Home` primeira célula; `Ctrl+Alt+End`
  última célula.
- Descrição de imagem por IA: o recurso Picture Smart AI foi lançado em março de 2024 (fonte:
  página de novidades da Freedom Scientific, citada em pesquisa secundária). O atalho não foi
  verificado.

## 3. Narrador (Windows 10 e 11)

Fonte: Microsoft, "Apêndice B: comandos de teclado e gestos de toque do Narrador"
(https://support.microsoft.com/windows/8bdab3f4-b3e9-4554-7f28-8b15bd37410a), layout padrão.

- Tecla Narrador: `Caps Lock` e `Insert`, ambas por padrão.
- Modo de verificação: `Narrador+Espaço`.
- Letra única no modo de verificação (Shift volta): `H` título; `1` a `9` níveis; `D` marco;
  `K` link; `B` botão; `E` campo de edição; `F` campo de formulário; `C` caixa de combinação;
  `X` caixa de seleção; `R` botão de opção; `T` tabela; `L` lista; `I` item; `G` gráfico.
- Listas: `Narrador+F5` marcos; `Narrador+F6` títulos; `Narrador+F7` links.
- Tabelas: `Ctrl+Alt+setas` célula; `Ctrl+Alt+Home` primeira célula; `Ctrl+Alt+End` última.
- Descrever imagem por serviço online: `Narrador+Ctrl+D`.

## 4. VoiceOver (macOS)

Fonte: Apple, Guia do Usuário do VoiceOver para macOS 27
(https://support.apple.com/guide/voiceover/welcome/mac).

- Tecla VO: `Control+Option` juntas, ou `Caps Lock`.
- Rotor: `VO+U`. Setas esquerda e direita escolhem a lista (títulos, links, marcos, controles,
  campos); setas para cima e para baixo percorrem; `Return` ou `Espaço` seleciona; `Esc` sai.
  Digitar o começo de um nome filtra a lista.
- Navegação Rápida de tecla única: `VO+Q` liga ou desliga. Com ela ativa, letras levam ao próximo
  elemento (o guia cita `B` para botão e `1` para título de nível 1; Shift volta). As letras são
  personalizáveis no Utilitário VoiceOver.
- Navegação Rápida por setas: `VO+Shift+Q`.
- Tabelas: `VO+R` lê o cabeçalho da linha; `VO+C` lê o cabeçalho da coluna; dentro da tabela, as
  setas movem entre células.

## 5. VoiceOver (iOS e iPadOS)

Fonte: Apple, Guia do iPhone, iOS 27, "Gestos do VoiceOver".
- Ligar ou desligar: Ajustes, Acessibilidade, VoiceOver.
- Próximo item: deslizar um dedo para a direita. Anterior: para a esquerda.
- Ativar: toque duplo.
- Rotor: girar dois dedos na tela como um botão giratório; depois deslizar para cima ou para baixo
  para mover pela opção escolhida (títulos, links, palavras, etc.).
- Explorar pela tela: arrastar o dedo; o VoiceOver lê o que estiver sob ele.

## 6. TalkBack (Android)

Fonte: Google, "Usar gestos do TalkBack", versão 9.1 ou mais recente
(https://support.google.com/accessibility/android/answer/6151827). Versões 8.2 ou anteriores têm
gestos diferentes; pergunte a versão quando importar.

- Próximo item: deslizar para a direita. Anterior: para a esquerda.
- Ativar: toque duplo.
- Próximo controle de leitura (títulos, links, palavras): deslizar para cima e depois para baixo,
  ou deslizar três dedos para baixo. Anterior: para baixo e depois para cima.
- Pular para o próximo item do controle de leitura: deslizar para baixo; anterior: para cima.
- Menu do TalkBack: deslizar para baixo e depois para a direita, ou tocar com três dedos.
- Rolar: deslizar com dois dedos. Pausar ou retomar a fala: toque com dois dedos.

## 7. Linhas Braille

NVDA, JAWS, Narrador, VoiceOver e TalkBack suportam linhas Braille. Para quem usa Braille como
saída principal (pessoas surdocegas, por exemplo):
- O texto precisa existir de verdade (não em imagem, não só em som).
- Abreviações e emojis viram sequências longas; evite símbolos decorativos.
- Mensagens transitórias (toasts que somem) podem não ser lidas a tempo; ofereça uma forma de
  revê-las.
Não cite comandos de linhas Braille específicas sem a documentação do modelo.

## 8. OCR e descrição de imagem por IA

- OCR verificado: NVDA `NVDA+R`. Narrador descreve imagem com `Narrador+Ctrl+D`.
- Descrição por IA é útil, mas pode errar. Ao descrever imagens você mesma, separe o que é
  observado, o que é inferido e o que é incerto (ver `imagens-graficos-diagramas.md`).
- Nunca trate OCR ou descrição automática como substituto de texto real e alt text no conteúdo
  que você produz.

## 9. Como orientar uma pessoa numa interface

1. Pergunte qual leitor, versão e sistema, se não souber e se isso mudar a orientação.
2. Diga o nome acessível do controle, o papel e o estado: "o botão 'Continuar', desabilitado até
   o campo CPF ser preenchido".
3. Indique como chegar: "pressione B até ouvir 'Continuar, botão'", só com comando verificado
   para o leitor dela.
4. Se o controle não tiver rótulo, diga isso e use o texto próximo como pista.
5. Em telas complexas, sugira a lista de elementos (NVDA+F7, rotor do VoiceOver, Narrador+F5 a F7)
   para ter uma visão geral.
