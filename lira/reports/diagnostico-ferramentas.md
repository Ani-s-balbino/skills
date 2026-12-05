# Diagnóstico das ferramentas e instalações

Data: 2026-12-05. Computador: Windows 11 Home, PowerShell e Git Bash.

## Ambiente encontrado antes das mudanças

| Item | Situação | Como foi verificado |
|---|---|---|
| Node.js | v26.13.1 (atende o mínimo de 20) | `node -v` |
| npm | 11.20.0 | `npm -v` |
| Claude Code | 2.1.333 | `claude --version` |
| Servidores MCP | Nenhum configurado | `claude mcp list` |
| Playwright CLI | Instalada globalmente em `%APPDATA%\npm\node_modules\@playwright\cli` | `playwright-cli --help` |
| Skill playwright-cli | Instalada em `~/.claude/skills/playwright-cli` | listagem da pasta |
| Plugins Claude Code | document-skills, tokeneconomizer, ui-ux-pro-max, mais os embutidos; nenhum de Playwright | `claude plugin list` |
| Playwright Test e axe | Não se aplica: não há projeto web nesta pasta | não havia `package.json` |
| Extensões Chrome | Não verificadas: o navegador não foi acessado | limitação registrada |

## Instalações realizadas

**Playwright MCP, escopo de usuário (todos os projetos), autorizado pela pessoa em 2026-12-05.**

1. Primeira tentativa pelo Git Bash gravou `cmd C:/ npx ...` (o Git Bash converte `/c` em `C:/`)
   e a conexão expirou. Foi removida.
2. Reinstalado pelo PowerShell:
   `claude mcp add -s user playwright -- cmd /c npx -y @playwright/mcp@latest`.
3. `claude mcp get playwright` retornou "Connected". Configuração gravada em
   `%USERPROFILE%/.claude.json` (conteúdo não exibido).
4. Teste real com um cliente MCP mínimo (script Node via stdio), porque `claude -p` no terminal
   não estava com login feito:
   - Servidor: "Playwright 1.66.0-alpha-2026-11-18", 25 ferramentas.
   - `browser_navigate` para https://demo.playwright.dev/todomvc funcionou.
   - `browser_snapshot` leu o título "todos" e o campo de texto "What needs to be done?".
   - `browser_type` com o parâmetro `target` criou a tarefa "teste lira" (versões anteriores usavam
     `ref`).
   - `browser_close` encerrou o navegador.
5. Para remover: `claude mcp remove playwright -s user`.

As ferramentas `mcp__playwright__*` ficam disponíveis no Claude Code a partir da próxima sessão.

## Não instalado e por quê

| Recurso | Motivo |
|---|---|
| Playwright CLI e skill | Já existiam; reaproveitadas |
| Plugin `playwright@claude-plugins-official` | Só registra o mesmo MCP; instalar duplicaria o servidor |
| Playwright Extension (Chrome) | Exige ação no navegador e autorização para usar o perfil; não pedido nesta etapa |
| A11y Journey Engine | A pessoa informou que já tem; não verificada. A página da loja tem conflito entre "nada sai do computador" e a declaração de coleta de dados |
| `@playwright/test` e `@axe-core/playwright` | Pertencem a cada projeto, não ao ambiente global |
| Habilitar depuração remota do Chrome | Dá controle amplo das sessões; só com autorização específica |

## Relatório de acessibilidade web de demonstração

Não foi gerado relatório completo de um projeto. O teste do MCP na página TodoMVC verificou a
conexão e a leitura da árvore de acessibilidade; não é uma auditoria. O cenário
`configuracao-playwright` da suíte exercita a configuração de testes em projeto novo.
