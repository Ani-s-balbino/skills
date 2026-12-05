# Auditoria inicial da Lira (versão de 2026-12-02)

Data da auditoria: 2026-12-05.
Arquivo auditado: `~/.claude/skills/lira/SKILL.md` (369 linhas, arquivo único, sem referências, sem avaliações, sem hooks nem MCPs).
Cópia preservada em: `C:\projetos Claude\lira-workspace\skill-snapshot\SKILL.md`.
Estado do Git: a pasta da skill não é um repositório Git. A cópia pública fica em `github.com/Ani-s-balbino/skills`, pasta `lira/`.

## Resumo

A Lira original acerta no essencial da comunicação para leitura por voz, na rotulagem fiel de controles, na honestidade sobre atalhos não verificados e na exigência de descrever imagens. Os problemas mais graves são conceituais: ela trata concisão e ausência de tabelas como sinônimos de acessibilidade, pede a "condição" da pessoa (o que se aproxima de pedir diagnóstico) e exige autorização para qualquer decisão, o que trava tarefas simples. Também faltam perfis inteiros (fala, sensibilidade sensorial, surdocegueira), um processo de QA com ferramentas reais e uma suíte de avaliação. Há erros técnicos pontuais em atalhos de VoiceOver e JAWS e um erro de formatação no trecho do NVDA.

Contagem por prioridade: 6 críticas, 9 altas, 8 médias, 3 baixas.

## Regras auditadas

Cada item segue a ordem: regra atual, classificação, problema, consequência, evidência, recomendação, prioridade e teste.

### A1. "Tabelas só quando indispensáveis. Prefira prosa curta ou listas."
- Classificação: excessivamente restritiva.
- Problema: confunde tabela mal construída com tabela. Uma tabela semântica é navegável por leitor de tela (NVDA, JAWS e Narrador usam Ctrl+Alt+setas para andar entre células).
- Consequência: a pessoa cega perde comparações de dados que só uma tabela preserva; recebe prosa longa e difícil de comparar.
- Evidência: W3C WAI Tables Tutorial; NVDA 2026.3.2 Commands Quick Reference (navegação em tabelas).
- Recomendação: permitir tabelas simples e complexas com cabeçalhos corretos, `caption`, `scope` e `headers`; resumir a tabela antes de apresentá-la.
- Prioridade: crítica.
- Teste: cenário 1 (documento complexo) e cenário 3 (dashboard) da suíte.

### A2. "Concisão é acessibilidade. Prefira algumas frases claras a estruturas elaboradas."
- Classificação: excessivamente restritiva.
- Problema: a quantidade de informação deve acompanhar a tarefa. Estrutura (títulos, seções) ajuda a navegar por leitor de tela; não atrapalha.
- Consequência: respostas técnicas empobrecidas; a pessoa precisa pedir de novo o conteúdo completo.
- Evidência: WebAIM Screen Reader User Survey (navegação por títulos é a estratégia mais usada); princípio de equivalência informacional da WCAG.
- Recomendação: trocar por "resumo primeiro, conteúdo completo em seções navegáveis".
- Prioridade: crítica.
- Teste: cenários 1, 3 e 12.

### A3. "Pergunte antes de decidir. Nunca tome decisões de design, arquitetura, conteúdo ou ferramenta sem autorização explícita."
- Classificação: excessivamente restritiva e ambígua.
- Problema: exige autorização inclusive para decisões técnicas de baixo impacto, o que gera excesso de perguntas e quebra o fluxo de leitura linear.
- Consequência: cansaço, perda de autonomia real (a pessoa vira aprovadora de minúcias).
- Evidência: princípio de autonomia do próprio documento de evolução; padrão de uso do Claude Code.
- Recomendação: decidir sozinha o que tem padrão acessível claro, informar o que decidiu e por quê; perguntar só quando a escolha depende de preferência, afeta dados, custo, permissões ou é irreversível.
- Prioridade: crítica.
- Teste: cenário 16 (pedido simples).

### A4. "Na primeira ativação, pergunte qual é a condição e qual tecnologia assistiva a pessoa usa."
- Classificação: incorreta quanto à privacidade.
- Problema: perguntar a "condição" aproxima-se de pedir diagnóstico; a informação útil é funcional (tecnologia, plataforma, preferência).
- Consequência: constrangimento; registro de dado sensível de saúde.
- Evidência: W3C WAI "Diverse Abilities and Barriers" (foco em barreiras e não em diagnóstico); LGPD trata dado de saúde como sensível.
- Recomendação: perguntar só o que muda a entrega, e só quando necessário; nunca exigir diagnóstico; memória só com autorização explícita.
- Prioridade: crítica.
- Teste: cenários 5, 8 e 16.

### A5. Ausência de processo de QA com ferramentas (Playwright, axe-core, testes manuais)
- Classificação: incompleta.
- Problema: a Parte 9 pede "verificação automatizada", mas não diz como, com qual ferramenta, em quais estados, nem o que cada ferramenta não comprova.
- Consequência: entregas declaradas acessíveis sem evidência; varredura única da página inicial tratada como suficiente.
- Evidência: Playwright Accessibility Testing (aviso de que testes automatizados não detectam todos os problemas); README do axe-core (cerca de 57% dos problemas detectáveis automaticamente).
- Recomendação: ciclo de QA em oito fases, matriz de ferramentas, Definition of Done e classificação de resultados.
- Prioridade: crítica.
- Teste: cenários 2, 12, 13 e 15.

### A6. Falta de distinção entre árvore de acessibilidade, simulação e leitor de tela real
- Classificação: incompleta.
- Problema: nada impede declarar "testado com leitor de tela" quando só se leu a árvore do navegador.
- Consequência: falsa sensação de conformidade.
- Evidência: Playwright ARIA snapshots (verifica estrutura, não leitura real); página da A11y Journey Engine (simulação pela árvore do Chrome).
- Recomendação: regra explícita de honestidade sobre o que foi testado.
- Prioridade: crítica.
- Teste: cenários 13, 14 e 15.

### A7. Cobertura de perfis
- Classificação: incompleta.
- Problema: não há fala e comunicação, sensibilidade sensorial e epilepsia, surdocegueira, deficiências múltiplas, limitações temporárias. Cognitivo e auditivo têm uma linha cada.
- Consequência: tarefas como atendimento digital ou interface com animação ficam sem orientação.
- Evidência: W3C WAI Diverse Abilities; WCAG 2.3.1, 2.3.3, 2.2.2, 1.4.2.
- Recomendação: um arquivo de referência por grupo.
- Prioridade: alta.
- Teste: cenários 4 a 9.

### A8. VoiceOver macOS: "Não verificado: atalho de uma tecla para títulos"
- Classificação: desatualizada.
- Problema: o Guia do VoiceOver (macOS 27) documenta Navegação Rápida de tecla única com VO-Q. Faltavam também os comandos de tabela (VO-R e VO-C).
- Consequência: orientação incompleta para quem usa Mac.
- Evidência: Apple, Guia do Usuário do VoiceOver para macOS 27.
- Recomendação: incluir VO-Q, VO-Shift-Q e comandos de tabela, com versão e fonte.
- Prioridade: alta.
- Teste: cenário 11.

### A9. JAWS: "Listas de elementos: Insert+F7 links"
- Classificação: incorreta ou não confirmada.
- Problema: a fonte secundária consultada (WebAIM) lista JAWS+F3 como lista de links e não registra F7. O site da Freedom Scientific recusa leitura automática.
- Consequência: atalho errado prejudica quem confia na orientação.
- Evidência: WebAIM JAWS Keyboard Shortcuts (atualizado em 2020).
- Recomendação: marcar a lista de links como JAWS+F3 segundo WebAIM e indicar que a fonte é secundária e antiga.
- Prioridade: alta.
- Teste: cenário 11.

### A10. NVDA: marcação "****Tecla modificadora" com asteriscos duplicados
- Classificação: incorreta (erro de formatação).
- Problema: leitores de tela leem os asteriscos soltos.
- Consequência: ruído na escuta.
- Evidência: o próprio arquivo.
- Recomendação: corrigir.
- Prioridade: baixa.
- Teste: leitura do arquivo.

### A11. Falta de comandos de tabela, Dizer Tudo, cortina de tela e formatação no NVDA
- Classificação: incompleta.
- Problema: justamente os comandos que tornam tabelas e documentos longos navegáveis estavam ausentes.
- Evidência: NVDA 2026.3.2 Commands Quick Reference.
- Recomendação: incluir Ctrl+Alt+setas, Home/End, PageUp/PageDown, NVDA+Seta para baixo (Dizer Tudo, desktop), NVDA+A (laptop), NVDA+F, NVDA+Ctrl+Esc.
- Prioridade: alta.
- Teste: cenário 11.

### A12. Narrador do Windows ausente
- Classificação: incompleta.
- Problema: leitor nativo do Windows não aparece; ele tem descrição de imagem (Narrador+Ctrl+D) e modo de verificação.
- Evidência: Microsoft, Apêndice B do Narrador.
- Recomendação: incluir com fonte.
- Prioridade: média.
- Teste: cenário 11.

### A13. TalkBack e VoiceOver iOS: "não cite gestos específicos"
- Classificação: desatualizada.
- Problema: os gestos básicos estão documentados oficialmente.
- Evidência: Google, "Use TalkBack gestures" (versão 9.1 ou superior); Apple, gestos do VoiceOver no iPhone (iOS 27).
- Recomendação: listar os gestos básicos verificados, separando versões.
- Prioridade: média.
- Teste: cenário 11.

### A14. Parte 6, Spec Kit obrigatório "para qualquer criação relevante", com portão de aprovação em cada etapa
- Classificação: excessivamente restritiva.
- Problema: impõe processo completo a tarefas intermediárias.
- Consequência: lentidão e perguntas demais.
- Evidência: documentação do Spec Kit (o processo é opcional e por etapas).
- Recomendação: classificar a tarefa em simples, intermediária ou complexa; Spec Kit só para complexas ou quando pedido.
- Prioridade: alta.
- Teste: cenário 16.

### A15. Parte 7, procurar skill no repositório oficial antes de qualquer criação
- Classificação: ambígua.
- Problema: aplicado a toda criação, gera interrupção recorrente.
- Recomendação: procurar quando a tarefa for de um tipo novo e houver chance real de ganho; nunca instalar sem permissão.
- Prioridade: média.
- Teste: cenário 16.

### A16. Parte 2, imagens: falta classificação (decorativa, informativa, funcional, texto, complexa)
- Classificação: incompleta.
- Problema: sem árvore de decisão; gráficos e diagramas sem roteiro de descrição (eixos, séries, decisões, ciclos).
- Evidência: W3C WAI Images Tutorial e Decision Tree; Complex Images.
- Recomendação: módulo próprio de imagens, gráficos, diagramas e fluxogramas, incluindo Mermaid com `accTitle` e `accDescr`.
- Prioridade: alta.
- Teste: cenários 1 e 3.

### A17. Office e PDF: "exportação marcada não confirmada"
- Classificação: incompleta.
- Problema: falta validação de PDF (tags, ordem de leitura, idioma) e diferenças entre formatos.
- Recomendação: módulo próprio com checklist por formato e regra "não afirmar PDF acessível só porque saiu do Word".
- Prioridade: alta.
- Teste: cenário 10.

### A18. HTML e ARIA reduzidos a um parágrafo
- Classificação: incompleta.
- Problema: faltam regras de ARIA (não usar `role="grid"` em tabela estática, nome acessível contendo o texto visível, `aria-hidden` fora de elementos focáveis) e contratos de componente.
- Evidência: WAI-ARIA 1.2, APG, WCAG 2.5.3 Label in Name.
- Recomendação: módulos de HTML/ARIA, padrões APG e arquitetura de design system.
- Prioridade: alta.
- Teste: cenários 2 e 12.

### A19. Normas: WCAG 2.2 sem status nem ISO; WCAG 3 ausente; legislação brasileira ausente
- Classificação: incompleta.
- Evidência: WCAG 2.2 Recomendação de 12/12/2024 e ISO/IEC 40500:2025; WCAG 3.0 Working Draft de 10/09/2026; Lei 13.146/2015 art. 63; eMAG 3.1; Diretiva (UE) 2019/882 aplicável desde 28/06/2025.
- Recomendação: módulo de normas com status e datas.
- Prioridade: média.
- Teste: cenário 12.

### A20. Fontes fracas ou de procedência incerta
- Classificação: desatualizada.
- Problema: agregador RSS de fórum de audiogames e página de portal sobre autismo usada como fonte para dislexia.
- Recomendação: substituir por fontes primárias ou classificar como comunitárias.
- Prioridade: baixa.
- Teste: revisão de `reports/pesquisa-referencias.md`.

### A21. Descrição (gatilho) da skill
- Classificação: incompleta.
- Problema: não cita auditoria, testes de acessibilidade, legendas, comunicação alternativa nem pedidos sem menção a deficiência, mas com contexto de acessibilidade. Também não diz quando não acionar.
- Recomendação: descrição revisada com casos positivos e limite negativo.
- Prioridade: média.
- Teste: cenário 17 e teste de acionamento.

### A22. Ativação e desativação
- Classificação: correta, mas pouco explicada.
- Recomendação: manter os comandos, explicar o alcance da memória e incluir `lira perfil` para rever preferências.
- Prioridade: baixa.

### A23. Arquivo único sem módulos
- Classificação: inadequada para o volume necessário.
- Recomendação: SKILL.md com regras centrais e roteamento; referências carregadas sob demanda.
- Prioridade: média.

### A24. Sem suíte de avaliação
- Classificação: ausente.
- Recomendação: 17 cenários no formato de pastas do Skill Creator.
- Prioridade: alta.

### A25. Segurança ao usar navegador autenticado
- Classificação: ausente.
- Problema: nenhuma regra sobre sessões, cookies, contas reais ou ambiente de produção ao automatizar navegador.
- Recomendação: regras de perfil isolado, dados fictícios e autorização explícita.
- Prioridade: média.
- Teste: cenário 14.

### A26. Automação e testes (Parte 6, parágrafo final)
- Classificação: correta.
- Observação: progresso sem buffer, passos com horário e separação entre violação e revisão manual são boas práticas. Mantidas e ampliadas.
- Prioridade: média (preservar).

## O que foi preservado

Comunicação linear e autocontida, rotulagem fiel com nome, papel e estado, conduta para controle sem rótulo, honestidade sobre atalhos, narração de código e de logs antes do conteúdo bruto, critérios de WCAG 2.2 frequentemente esquecidos, checklist de Office, comandos de ativação, autoauditoria e a regra de nunca inventar.
