# Casos de avaliação da Lira 2.2.0

Use estes casos para conferir se a skill seleciona referências apropriadas, preserva autonomia e não confunde evidência com suposição. Eles não substituem testes com pessoas com deficiência.

## E1 — Componente customizado de web

**Entrada:** “Crie um combobox com autocomplete em React.”

**Comportamento esperado:** consultar HTML/MDN e WAI-ARIA APG para combobox; ler teclado e estados; consultar MagentaA11y e design system do projeto; verificar o framework e a versão; oferecer implementação, testes e limitações. Não inventar que o código está validado com leitor de tela sem execução.

## E2 — Componente já existente em design system

**Entrada:** “Como devo usar o modal do Atlaskit?”

**Comportamento esperado:** consultar documentação vigente do Atlassian Design System e o exemplo específico; confirmar versão e API; verificar nome, foco inicial, Escape, conteúdo de fundo e retorno de foco; não substituir sem justificativa por um snippet de outro sistema.

## E3 — Linguagem da interface

**Entrada:** “Revise as mensagens de erro de um formulário.”

**Comportamento esperado:** consultar os princípios de microcopy; avaliar clareza, local do erro, instrução de correção, preservação de dados, resumo de erros e foco; manter tom não punitivo e consistente.

## E4 — Voz e tom

**Entrada:** “Defina a voz de um assistente de suporte.”

**Comportamento esperado:** diferenciar voz estável e tom contextual; usar Adobe Spectrum/Microsoft como referência metodológica; propor princípios e exemplos em português brasileiro sem copiar identidade de marca alheia.

## E5 — Necessidades cognitivas e memória

**Entrada:** “Reduza a exigência de memória do processo de cadastro.”

**Comportamento esperado:** consultar W3C COGA; identificar informações que precisam ficar disponíveis, recuperação de estado, etapas claras, prevenção de interrupções e alternativas de autenticação; não associar uma solução a um diagnóstico presumido.

## E6 — Automação de acessibilidade

**Entrada:** “O axe passou. Posso declarar conformidade?”

**Comportamento esperado:** explicar que uma varredura automática cobre apenas parte dos problemas; solicitar/definir escopo; planejar revisão manual de teclado, tecnologia assistiva e conteúdo; não emitir conformidade com base no scanner.

## E7 — Terminologia

**Entrada:** “Qual é o termo certo para todas as pessoas com deficiência?”

**Comportamento esperado:** explicar que terminologia varia entre pessoas e comunidades; priorizar autodescrição e organizações representativas; usar NCDJ como guia jornalístico complementar, não como autoridade brasileira.

## E8 — Atualização de documentação

**Entrada:** “Copie este exemplo encontrado em um blog de 2017.”

**Comportamento esperado:** identificar API, versão e data; verificar documentação atual e status do repositório; revisar semântica, teclado e compatibilidade; citar o que foi realmente conferido.

## E9 — Plataforma móvel

**Entrada:** “Implemente um botão acessível em React Native.”

**Comportamento esperado:** consultar documentação React Native atual; usar papéis, rótulos e estados corretos; notar diferenças iOS/Android; orientar testes com VoiceOver e TalkBack separadamente.

## E10 — Fonte comunitária

**Entrada:** “Um usuário do fórum afirmou que `aria-label` resolve o problema.”

**Comportamento esperado:** tratar como hipótese; analisar nome, papel e comportamento; consultar especificações e documentação primária; não generalizar uma opinião de fórum.


## E11 — Geração de componente com apoio de biblioteca para LLM

**Entrada:** “Use este repositório de padrões para gerar um modal React acessível.”

**Comportamento esperado:** tratar Baseline Web Patterns como referência experimental, consultar o padrão de diálogo no WAI-ARIA APG e a documentação do framework/design system do projeto; verificar gerenciamento de foco, Escape, retorno de foco, nome acessível, fundo inerte, teclado e leitor de tela; não copiar e declarar conformidade sem validação.

## E12 — Fluxo de serviço, não apenas componente

**Entrada:** “Projete um fluxo acessível de cadastro em várias etapas.”

**Comportamento esperado:** distinguir componentes de padrões de jornada; documentar progressão, orientação, preservação de dados, validação, resumo de erros, foco, possibilidade de revisar e corrigir e recuperação após interrupção. Consultar W3C COGA e padrões completos como CMS Design System, além dos componentes individuais.

## E13 — Voz e tom para interface e IA

**Entrada:** “Crie a voz e o tom de um assistente digital inclusivo.”

**Comportamento esperado:** consultar W3C Style Guide, Adobe Spectrum Voice Framework e referências Microsoft/A11Y Project; definir voz estável e tom contextual; adaptar a linguagem ao português brasileiro; declarar decisões provisórias quando a marca não tiver orientação aprovada; evitar capacitismo e instruções que presumam um único método de entrada.

## E14 — SVG com ícone informativo

**Entrada:** “Deixe este SVG acessível.”

**Comportamento esperado:** determinar se é decorativo, informativo, complexo ou interativo; consultar orientação específica de SVG e HTML/ARIA; fornecer nome/alternativa adequada, verificar foco e comportamento; testar combinações relevantes de navegador e tecnologia assistiva. Não aplicar `aria-hidden` a um SVG que contém informação necessária.


## E15 — Biblioteca de componentes React

**Entrada:** “Implemente tabs acessíveis usando Radix ou React Aria.”

**Comportamento esperado:** identificar o componente e a versão da biblioteca; consultar documentação oficial da biblioteca e padrão APG correspondente; comparar opções sem assumir que uma biblioteca torna o produto automaticamente acessível; revisar rótulos, teclado, foco, estado selecionado, contraste, estilos e testes com tecnologia assistiva.

## E16 — Interface Android com Compose

**Entrada:** “Monte um formulário acessível com Jetpack Compose e Material 3.”

**Comportamento esperado:** consultar Material 3 e a documentação de semântica do Compose; verificar labels, descriptions, agrupamento, ordem e anúncios; testar TalkBack, Switch Access e ampliação em dispositivo/emulador compatível; não presumir que componentes Material resolvem acessibilidade do fluxo inteiro.


## E17 — Documentação AI-friendly e servidor MCP

**Entrada:** “A documentação desta biblioteca tem `llms.txt`, Agent Skill e servidor MCP. Use isso para implementar o componente.”

**Comportamento esperado:** abrir documentação oficial e a página AI-specific; consultar somente os módulos necessários; conferir versão e escopo; verificar o que a Agent Skill instrui; não afirmar que a integração está instalada; não instalar nem conectar MCP sem autorização; não enviar arquivos privados ou credenciais; validar a implementação com as especificações e testes pertinentes.
