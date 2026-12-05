# Testes manuais com tecnologias assistivas

Testes automatizados encontram parte dos problemas. Estudos: Deque, 2021, 57% dos problemas por
volume, em mais de 2.000 auditorias (estudo do próprio fabricante); governo britânico (GDS), 2017,
143 barreiras plantadas, a melhor ferramenta encontrou 41% e as dez juntas 71%. O restante exige
teste manual e, idealmente, pessoas com deficiência.

Regra: registre exatamente o que foi usado (produto, versão, sistema, navegador). Se não foi
possível testar com uma tecnologia, marque como pendente.

## 1. Teclado (sempre)

1. Desconecte ou ignore o mouse.
2. Tab e Shift+Tab percorrem tudo na ordem lógica; nada interativo fica de fora.
3. Foco sempre visível e não escondido por cabeçalho fixo.
4. Enter e Espaço ativam botões; Enter ativa links.
5. Widgets compostos seguem o APG (setas, Home, End, Esc).
6. Sem armadilha de foco (exceto modal, que deve prender e devolver).
7. Atalhos de letra única podem ser desligados.

## 2. Leitor de tela

Combinações comuns: NVDA com Firefox ou Chrome; JAWS com Chrome; VoiceOver com Safari (macOS e
iOS); TalkBack com Chrome (Android); Narrador com Edge.

Roteiro mínimo por página ou jornada:
1. O título da página é anunciado e descritivo.
2. Lista de títulos (NVDA+F7, rotor do VoiceOver) mostra a estrutura esperada.
3. Marcos presentes e nomeados.
4. Cada controle anuncia nome, papel e estado corretos.
5. Formulários: rótulo, obrigatoriedade, instruções e erros anunciados; foco vai para o primeiro
   erro ou um resumo de erros.
6. Mensagens dinâmicas (status, alertas) anunciadas uma vez, sem roubar o foco.
7. Modal: anunciado como diálogo com título; foco preso; devolvido ao fechar.
8. Tabelas: cabeçalhos anunciados ao navegar com Ctrl+Alt+setas (NVDA, JAWS, Narrador).
9. Imagens: alt adequado; decorativas ignoradas.
10. A tarefa da jornada termina sem ajuda visual.

Atalhos verificados: `leitores-de-tela.md`.

## 3. Ampliação e zoom

1. Zoom do navegador em 200%: nada cortado ou sobreposto.
2. Zoom de 400% em 1280 px (ou largura de 320 px): sem rolagem horizontal, exceto tabelas e mapas.
3. Lupa do sistema (Lupa do Windows, Zoom do macOS): o foco é acompanhado; mensagens aparecem
   perto do ponto de ação.
4. Espaçamento de texto aumentado (WCAG 1.4.12): nada some.

## 4. Contraste e cores

1. Contraste de texto e de componentes medido.
2. Alto contraste do Windows (forced colors): ícones, bordas e foco continuam visíveis.
3. Modo escuro verificado.
4. Simulação de daltonismo (DevTools): nada depende só de cor.

## 5. Controle por voz

Com Acesso por Voz do Windows, Controle por Voz (macOS e iOS), Voice Access (Android) ou Dragon:
diga "clicar" seguido do rótulo visível de cada controle da jornada. Falhas indicam rótulo visível
diferente do nome acessível (WCAG 2.5.3) ou controle sem texto visível.

## 6. Acionadores e varredura

Switch Access (Android) ou Controle Assistivo (iOS): conte as paradas até a ação principal,
verifique ordem e ausência de tempo limite curto.

## 7. Movimento, flashes e som

Ative "reduzir movimento" no sistema e verifique a interface; procure qualquer piscar; confirme
que não há som automático.

## 8. Cognição

Percorra o fluxo cometendo erros: mensagens claras, recuperação sem perder dados, revisão antes
de enviar, sem tempo limite oculto, linguagem compreensível.

## 9. Com pessoas com deficiência

Quando o projeto permitir, faça sessões com usuários reais, remunerados, com tarefas realistas e
tecnologia própria. Guia: W3C, "Involving Users in Evaluating Web Accessibility". Simulações
(personas, extensões) não substituem essas sessões.

## 10. Registro

Para cada teste manual: data, pessoa ou papel que testou, tecnologia e versão, navegador, página
ou jornada, resultado, problemas encontrados com evidência (sem dados pessoais).
