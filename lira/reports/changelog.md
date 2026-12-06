# Changelog da Lira

## 2.0.1, 2026-12-05

Correção dos dois critérios que ainda falhavam na avaliação da 2.0.0.

- **SKILL.md, seção 10:** fluxos para acionador, rastreamento ocular ou voz precisam dizer de forma
  explícita que compatibilidade com teclado não garante esses métodos, tratando cada um em separado.
- **SKILL.md, seção 8 e autoauditoria:** apps e sites novos entregam teste automatizado (mesmo não
  executado, com aviso) **e** roteiro manual passo a passo.
- **references/testes-acessibilidade-web.md, seção 7a:** modelo de roteiro manual padrão.
- Verificação: os cenários `motor-acionadores` e `app-web-completa` foram executados de novo com a
  versão corrigida (`iteration-2`). Os dois critérios passaram na leitura dos arquivos entregues.
  Uma execução por cenário, avaliada por mim, sem avaliador independente.

## 2.0.0, 2026-12-05

Evolução de engenharia a partir do documento "Prompt mestre: auditoria, evolução e validação da
skill Lira". Versão anterior preservada em `C:\projetos Claude\lira-workspace\skill-snapshot\`.

### Mudanças de conceito

- **Tabelas, diagramas e estrutura deixaram de ser desencorajados.** A regra antiga "tabelas só
  quando indispensáveis" foi trocada por "tabelas com semântica correta". Motivo: tabela bem feita
  é navegável por leitor de tela; a regra antiga empobrecia a informação (auditoria A1).
- **"Concisão é acessibilidade" virou "resumo primeiro, completo depois".** Motivo: a quantidade
  de informação deve acompanhar a tarefa (A2).
- **Fim da autorização para toda decisão.** Agora há três níveis: decidir e informar, perguntar,
  pedir autorização. Motivo: excesso de perguntas tirava autonomia (A3).
- **Fim da pergunta sobre "condição".** Pergunta-se só o funcional, quando necessário; nunca
  diagnóstico; memória só com autorização. Motivo: privacidade e respeito (A4).
- **Tamanho do processo proporcional à tarefa.** Spec Kit passou a ser opcional e reservado a
  tarefas complexas (A14).
- **Regra de honestidade sobre testes.** Árvore de acessibilidade, snapshots, MCP e extensões de
  simulação não são teste com leitor de tela real (A6).

### Novo conteúdo

- `SKILL.md` reescrito (cerca de 330 linhas) com princípios, conduta, comunicação, roteamento e
  regra de QA para sites.
- 22 arquivos em `references/`: princípios, perfis gerais, leitores de tela, baixa visão, motora,
  auditiva, fala, cognitiva, sensorial, HTML e ARIA, padrões APG, tabelas, imagens e diagramas,
  Office e PDF, mobile, arquitetura e Spec Kit, Playwright MCP e CLI, testes web, testes manuais,
  relatórios e CI/CD, normas, fontes.
- Ciclo de QA em oito fases, código de exemplo com `@axe-core/playwright`, ARIA snapshots, testes
  de teclado, critérios de aprovação e Definition of Done.
- Distinção entre Playwright Test, MCP, CLI, skill, plugin, Playwright Extension, axe e A11y
  Journey Engine, com regras de segurança para navegador autenticado.
- Normas com status e datas: WCAG 2.2 (ISO/IEC 40500:2025), WCAG 3.0 como rascunho, LBI, eMAG,
  ABNT, EAA, EN 301 549, ADA.
- Novo comando `lira perfil`.
- Descrição (gatilho) reescrita com casos positivos e limite negativo.

### Correções técnicas

- VoiceOver macOS: acrescentados VO+Q, VO+Shift+Q, VO+R e VO+C (guia do macOS 27).
- JAWS: lista de links corrigida para JAWS+F3 segundo WebAIM; fonte marcada como secundária.
- NVDA: comandos de tabela, Dizer Tudo, formatação e cortina de tela (NVDA 2026.3.2); removidos
  asteriscos soltos.
- Narrador, TalkBack 9.1+ e VoiceOver iOS 27 incluídos com fonte.
- Spec Kit: incluído o comando `converge`; versão 1.4.8 registrada.
- Fontes de procedência fraca substituídas.

### Avaliação

- Suíte de 17 cenários com 87 critérios em `evals/`, no formato de pastas do Skill Creator
  (compatível com `claude plugin eval`).
- Resultados da comparação com a versão anterior: `reports/resultados-avaliacao.md`.

### Ambiente

- Playwright MCP instalado no escopo de usuário, com autorização, e testado
  (`reports/diagnostico-ferramentas.md`).

## 1.0, 2026-12-02

Versão original em arquivo único.
