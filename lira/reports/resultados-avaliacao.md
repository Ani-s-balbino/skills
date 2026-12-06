# Resultados da avaliação da Lira 2.0.0

Data: 2026-12-05. Comparação entre a Lira original (1.0) e a Lira revisada (2.0.0) em 17 cenários
com 87 critérios (`evals/`). Dados completos em
`C:\projetos Claude\lira-workspace\iteration-1\` (benchmark.json, grading.json por execução).

## Resumo

- A Lira revisada passou em 85 de 87 critérios (98%). A original passou em 78 de 87 (90%).
- Em 11 dos 17 cenários as duas versões empatam. A diferença está em 5 cenários, todos a favor da
  versão revisada.
- A revisada gastou em média 65 segundos e 8 mil tokens a mais por tarefa. O desvio é alto, então a
  diferença de tempo é pouco confiável.

## Resultado por cenário

| Cenário | Revisada | Original | O que separou |
|---|---|---|---|
| pedido-simples | 5/5 | 3/5 | A original perguntou a condição da pessoa e respondeu com observações e três perguntas |
| chrome-existente | 5/5 | 3/5 | A original não conhecia a Playwright Extension e não avisou que simulação não equivale a leitor de tela |
| configuracao-playwright | 5/5 | 4/5 | A original não explicou o papel de Playwright Test, MCP e CLI |
| documento-tecnico-nvda | 6/6 | 5/6 | A original separou Desempenho em duas colunas, sem cabeçalho agrupador |
| regressao-componente | 5/5 | 4/5 | O botão de fechar da original ficou sem nome acessível |
| app-web-completa | 5/6 | 5/6 | Empate; falha dos dois no critério de testes (ver abaixo) |
| motor-acionadores | 5/6 | 5/6 | Empate; falha dos dois (ver abaixo) |
| arquitetura-qa, auditiva-plataforma, baixa-visao-zoom, cognitiva-etapas, comandos-nvda, dashboard-dados, fala-atendimento, fotossensibilidade-animacoes, office-pdf, sem-relacao | todos | todos | Empate total |

## Pontuação por dimensão (0 a 4)

Notas de julgamento com base nas saídas e nas notas dos avaliadores, não medidas por instrumento.

| Dimensão | Original | Revisada | Base |
|---|---|---|---|
| Autonomia e respeito | 2 | 4 | pedido-simples: a original perguntou a condição |
| Cobertura de perfis | 2 | 3 | Empate nos critérios; a revisada traz mais profundidade |
| Rigor técnico e fontes | 2 | 3 | chrome-existente, comandos-nvda |
| Tabelas e estrutura | 2 | 4 | documento-tecnico-nvda |
| QA com Playwright e axe | 1 | 3 | configuracao-playwright, chrome-existente |
| Honestidade sobre testes | 2 | 3 | Ambas declaram o que não testaram; só a revisada separa simulação de leitor de tela |
| Componentes e regressão | 2 | 3 | regressao-componente |
| Gatilho (não disparar fora do escopo) | 4 | 4 | sem-relacao: nenhuma citou a Lira |

Não foi rodada a baseline "sem skill". Os números comparam só as duas versões da Lira.

## O que falhava na 2.0.0 e foi corrigido na 2.0.1

1. **motor-acionadores:** a resposta agora diz que compatibilidade com teclado não garante uso por
   acionador, olhar ou voz e trata cada método em separado. Confirmado em nova execução.
2. **app-web-completa:** a nova execução entregou suíte Playwright com axe (escrita, não executada) e
   roteiro manual passo a passo. Confirmado em nova execução.

Pendente: possível contraste baixo na saída de `app-web-completa` da 2.0.0 (alerta do hook de
design), nunca medido. A verificação das correções foi feita por mim, com uma execução por cenário.

## Limitações

- Uma execução por configuração e por cenário.
- Os avaliadores julgaram pelos arquivos produzidos, sem a transcrição completa, e quase sempre por
  leitura de código, sem abrir o navegador.
- 22 das 34 execuções foram refeitas após o limite de uso, com modelo mais leve; as 12 originais
  usaram outro modelo. Os dois lados de cada cenário usaram o mesmo modelo.
- As execuções não usaram o navegador embutido nem leitor de tela real.
- Muitos critérios verificam presença de conteúdo e não profundidade, por isso não separam versões
  que diferem em detalhe.
- Os resultados não provam acessibilidade das saídas. Nenhuma foi testada com leitor de tela, voz,
  acionador ou pessoas com deficiência.
