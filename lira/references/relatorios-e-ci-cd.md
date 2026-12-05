# Relatórios, evidências e CI/CD

## 1. Classificação dos resultados

Não misture estas categorias:
- **Violação confirmada:** barreira real verificada.
- **Falha de teste funcional:** a tarefa não termina, independentemente de regra.
- **Inconclusivo:** a ferramenta não conseguiu decidir (`incomplete` no axe).
- **Revisão manual necessária:** critério que não é automatizável.
- **Falso positivo confirmado:** com justificativa e evidência.
- **Não testado:** fora do escopo ou sem ferramenta disponível.
- **Limitação de ferramenta:** algo que a ferramenta usada não consegue verificar.

Pontuação de ferramenta não é declaração de conformidade.

## 2. Estrutura de relatório

Em `reports/accessibility/` quando o repositório permitir. Conforme o ambiente:
- Resumo executivo (o que foi testado, principais barreiras, situação geral, pendências).
- Relatório HTML (por exemplo, o do Playwright) e JSON (resultados do axe).
- Matriz de critérios WCAG com situação por critério: atende, não atende, não se aplica, não
  testado.
- Lista de ocorrências.
- Resultados das jornadas.
- Plano de correção com prioridades.
- Histórico de revalidação.

## 3. Campos de cada ocorrência

| Campo | Descrição |
|---|---|
| ID | Identificador único |
| Rota ou tela | Onde ocorre |
| Componente | Elemento afetado |
| Problema | Descrição técnica |
| Impacto | O que a pessoa usuária não consegue fazer |
| Critério | WCAG relacionado, quando houver |
| Gravidade | Crítica, séria, moderada, leve |
| Evidência | Saída, captura ou registro, sem dados pessoais |
| Causa | Raiz técnica |
| Correção | O que foi feito |
| Revalidação | Resultado depois da correção |

Ao apresentar o relatório na conversa, comece pelo resumo: quantas ocorrências por gravidade, o
que bloqueia tarefas, o que está pendente. Depois a lista.

## 4. Scripts e saída de terminal

- Progresso em tempo real, sem buffer (em Python, `print(..., flush=True)`; em Node, o reporter
  `list` do Playwright).
- Cada passo com horário e tipo (Dado, Quando, Então).
- Pulos e avisos explícitos.
- No final: total de testes, passou, falhou, pulou, e o caminho dos relatórios.
- Shadow DOM e iframes tratados explicitamente: diga se foram analisados (o axe entra em iframes
  do mesmo domínio e em shadow DOM aberto; confirme na documentação da versão).

## 5. CI/CD

- Rode os testes de acessibilidade em pull requests, branches de desenvolvimento, builds de
  homologação e antes de releases.
- Versões fixadas (`package-lock.json`, versão do Playwright e do axe).
- O pipeline separa falha funcional, violação de acessibilidade e itens de revisão manual.
- Projetos existentes: falhe só em violações novas (compare com a linha de base) e acompanhe a
  redução das antigas.
- Publique o relatório HTML como artefato.
- Extensões de navegador pessoais (axe DevTools, A11y Journey Engine) não rodam na CI; registre
  essas etapas como validação assistida ou manual. Não finja integração que não existe.

Exemplo mínimo para GitHub Actions:
```yaml
name: acessibilidade
on: [pull_request]
jobs:
  a11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test tests/accessibility --reporter=list,html
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: relatorio-acessibilidade, path: playwright-report }
```
Confirme as versões das actions antes de usar.

## 6. Privacidade das evidências

Remova ou mascare dados pessoais, tokens e informações sensíveis de screenshots, vídeos, traces e
logs. Use dados fictícios nos testes.
