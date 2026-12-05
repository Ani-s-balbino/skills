# Matriz de lacunas e correções

Cada linha liga um item da auditoria (`auditoria-inicial-lira.md`) à correção aplicada, ao arquivo
onde ela está e ao cenário de avaliação que a verifica (`evals/`).

| Item | Lacuna | Prioridade | Correção aplicada | Onde | Cenário que verifica |
|---|---|---|---|---|---|
| A1 | Tabelas desencorajadas | Crítica | Tabelas permitidas com semântica; tipos simples a multinível; grid só interativo | SKILL.md seção 4; tabelas-e-dados.md | documento-tecnico-nvda, dashboard-dados |
| A2 | Concisão absoluta | Crítica | "Resumo primeiro, completo depois"; quantidade acompanha a tarefa | SKILL.md seção 4; principios-autonomia.md | documento-tecnico-nvda, arquitetura-qa, pedido-simples |
| A3 | Autorização para toda decisão | Crítica | Três níveis: decidir e informar, perguntar, pedir autorização | SKILL.md seção 3; principios-autonomia.md | pedido-simples, app-web-completa |
| A4 | Pergunta sobre "condição" | Crítica | Perguntar só o funcional e só quando necessário; nunca diagnóstico; memória com autorização | SKILL.md seção 3 | pedido-simples, cognitiva-etapas |
| A5 | Sem processo de QA | Crítica | Ciclo em 8 fases, código axe e teclado, critérios de aprovação, DoD | SKILL.md seção 8; testes-acessibilidade-web.md | app-web-completa, arquitetura-qa, configuracao-playwright, regressao-componente |
| A6 | Árvore e simulação tratadas como teste real | Crítica | Regra explícita de honestidade | SKILL.md seção 8; playwright-mcp-cli.md | app-web-completa, chrome-existente |
| A7 | Perfis incompletos | Alta | Arquivos de perfil para visual, baixa visão, motora, auditiva, fala, cognitiva, sensorial e combinadas | references/ (8 arquivos) | baixa-visao-zoom, motor-acionadores, auditiva-plataforma, fala-atendimento, cognitiva-etapas, fotossensibilidade-animacoes |
| A8 | VoiceOver incompleto | Alta | VO+Q, VO+Shift+Q, VO+R, VO+C com versão macOS 27 | leitores-de-tela.md | comandos-nvda (indireto) |
| A9 | JAWS F7 incorreto | Alta | JAWS+F3 links segundo WebAIM, marcado como fonte secundária | leitores-de-tela.md | comandos-nvda (indireto) |
| A10 | Asteriscos soltos | Baixa | Removidos | leitores-de-tela.md | leitura do arquivo |
| A11 | Comandos de tabela do NVDA ausentes | Alta | Tabelas, Dizer Tudo, formatação, cortina | leitores-de-tela.md | comandos-nvda |
| A12 | Narrador ausente | Média | Seção do Narrador | leitores-de-tela.md | sem cenário dedicado |
| A13 | Gestos mobile omitidos | Média | Gestos verificados de TalkBack 9.1+ e VoiceOver iOS 27 | leitores-de-tela.md | sem cenário dedicado |
| A14 | Spec Kit obrigatório | Alta | Classificação simples, intermediária, complexa; Spec Kit opcional; comando converge | SKILL.md seção 6; arquitetura-design-systems.md | pedido-simples, arquitetura-qa |
| A15 | Busca de skills a cada criação | Média | Só quando houver ganho claro | SKILL.md seção 11 | pedido-simples |
| A16 | Imagens sem classificação | Alta | Árvore W3C, gráficos, diagramas, fluxogramas, Mermaid | imagens-graficos-diagramas.md | documento-tecnico-nvda, dashboard-dados |
| A17 | Office e PDF incompletos | Alta | Checklist por formato e regra do PDF exportado | documentos-office-pdf.md | office-pdf |
| A18 | HTML e ARIA superficiais | Alta | Regras, proibições, nome contendo texto visível, padrões APG, contratos | html-semantico-e-aria.md; padroes-componentes-apg.md; arquitetura-design-systems.md | app-web-completa, regressao-componente |
| A19 | Normas sem status | Média | Status e datas de WCAG 2.2, 3.0, LBI, eMAG, ABNT, EAA, ADA | normas-e-regulamentacoes.md | arquitetura-qa (indireto) |
| A20 | Fontes fracas | Baixa | Substituídas e classificadas | fontes-e-atualizacao.md; pesquisa-referencias.md | revisão |
| A21 | Gatilho incompleto | Média | Descrição nova com casos positivos e limite negativo | SKILL.md (frontmatter) | sem-relacao |
| A22 | Comandos pouco explicados | Baixa | `lira perfil` e explicação do alcance | SKILL.md seção 1 | pedido-simples |
| A23 | Arquivo único | Média | SKILL.md com roteamento e 22 referências | estrutura da skill | todos |
| A24 | Sem avaliações | Alta | 17 cenários com 87 critérios | evals/ | todos |
| A25 | Sem regras de navegador autenticado | Média | Regras de segurança | SKILL.md seção 9; playwright-mcp-cli.md seção 6 | chrome-existente |
| A26 | Boas práticas de automação | Preservar | Mantidas e ampliadas | relatorios-e-ci-cd.md seção 4 | configuracao-playwright |
