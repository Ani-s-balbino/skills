# Testes de acessibilidade web: ciclo de QA

Todo site ou app criado ou modificado substancialmente precisa de plano de testes e avaliação
compatível com o escopo. A profundidade acompanha risco e complexidade, sem dispensar o essencial.

## 1. Ciclo

Planejar, projetar, implementar, testar, identificar barreiras, corrigir, revalidar, homologar e
documentar, monitorar regressões.

**Fase 1, planejamento.** Liste funcionalidades, perfis e necessidades, tecnologias assistivas e
navegadores do escopo, jornadas prioritárias, componentes interativos, critérios WCAG aplicáveis
(normalmente WCAG 2.2 A e AA), riscos, critérios de aceite e estratégia automatizada e manual.
Monte a matriz (modelo em `arquitetura-design-systems.md`, seção 5).

**Fase 2, projeto.** Estrutura semântica, títulos, marcos, ordem de leitura e de foco, nomes
acessíveis, estados, teclado e outros métodos de entrada, mensagens dinâmicas, gestão de foco,
formulários e erros, componentes reutilizáveis, testabilidade.

**Fase 3, implementação.** Semântica e comportamento durante a construção. HTML nativo primeiro.

**Fase 4, testes durante o desenvolvimento.** A cada componente relevante: teste funcional, axe no
estado certo, papel e nome e estado, teclado e foco, mensagens. Corrija e rode de novo.

**Fase 5, jornadas.** Cada cenário tem objetivo, pré-condições, etapas, interações e resultado
esperado. Exemplos: cadastro, login e recuperação de senha, busca e filtro, consulta de dados,
edição e exclusão em ambiente de teste, envio de formulário, confirmação, navegação entre seções,
modal, fluxo com várias etapas, estados de sucesso, vazio, carregando e erro. Confirme que a
tarefa termina pelo método previsto, não só que os elementos existem.

**Fase 6, avaliação automatizada e manual.** Automatizada: Playwright Test, axe, ARIA snapshots,
teclado, regressão; MCP ou CLI para exploração; axe DevTools e A11y Journey Engine como apoio.
Manual: ver `testes-manual-tecnologias-assistivas.md`.

**Fase 7, correção e regressão.** Para cada problema: evidência, causa e componente, critério,
impacto na pessoa, prioridade, correção na origem, reexecução do teste que falhou, regressão nas
jornadas relacionadas, atualização do relatório. Nunca esconda violação com `aria-hidden`,
exclusão de regra ou seletor frágil.

**Fase 8, homologação.** Relatório com ferramentas e versões, navegadores, páginas e estados,
jornadas, tecnologias assistivas realmente usadas, violações encontradas, corrigidas e pendentes,
testes não realizados, evidências e limitações (ver `relatorios-e-ci-cd.md`).

## 2. Estrutura sugerida de testes Playwright

```
tests/
  accessibility/
    pages/        varredura axe por página e estado
    components/   contrato de cada componente
    journeys/     tarefas completas
    keyboard/     ordem de foco, armadilhas, atalhos
    fixtures/     configuração do axe, dados fictícios, helpers
  e2e/
reports/
  accessibility/
```
É sugestão; adapte ao repositório.

## 3. axe com Playwright

Fonte: https://playwright.dev/docs/accessibility-testing. Pacote `@axe-core/playwright`
(axe-core 4.14.1 em novembro de 2026).

```ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('formulário de cadastro com erros não tem violações automáticas', async ({ page }) => {
  await page.goto('/cadastro');
  await page.getByRole('button', { name: 'Criar conta' }).click(); // provoca os erros
  await page.getByRole('alert').waitFor();
  const resultado = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(resultado.violations).toEqual([]);
});
```
Notas verificadas:
- `include('#seletor')` limita a análise; espere o elemento aparecer antes.
- `exclude('#seletor')` exclui o elemento **e todos os descendentes**: use só com justificativa
  registrada.
- `disableRules([...])` desliga regras: registre motivo e plano.
- A documentação do Playwright cita as tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`. A regra
  WCAG 2.2 do axe (`target-size`, tag `wcag22aa`) vem desligada por padrão; inclua a tag para
  ativá-la.
- Anexe o resultado ao relatório com `testInfo.attach()`.
- O axe também retorna `incomplete`: itens que exigem revisão manual. Não os descarte.

**Analise o estado certo:** abra o modal antes de analisar o modal; expanda o menu; submeta o
formulário com dados inválidos para analisar os erros. A página fechada não cobre o que aparece
depois da interação.

## 4. Seletores acessíveis

Prefira `getByRole('button', { name: 'Salvar' })`, `getByLabel('E-mail')`, `getByText` quando
fizer sentido, `getByPlaceholder` só se o placeholder fizer parte do contrato. Se o teste não
encontra o botão por papel e nome, é sinal de problema de acessibilidade: corrija o componente, não
troque para seletor CSS.

## 5. ARIA snapshots

Fonte: https://playwright.dev/docs/aria-snapshots.
```ts
await expect(page.getByRole('navigation', { name: 'Principal' })).toMatchAriaSnapshot(`
  - navigation "Principal":
    - list:
      - listitem:
        - link "Início"
`);
```
Comparação sensível a maiúsculas e à ordem, com espaço normalizado; aceita correspondência
parcial. Atualizar: `npx playwright test --update-snapshots`. Verifica papéis, nomes, estados e
estrutura. **Não é teste com leitor de tela.**

## 6. Testes de teclado

```ts
test('modal prende e devolve o foco', async ({ page }) => {
  await page.goto('/');
  const abrir = page.getByRole('button', { name: 'Abrir filtros' });
  await abrir.click();
  const dialogo = page.getByRole('dialog', { name: 'Filtros' });
  await expect(dialogo).toBeVisible();
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    await expect(dialogo.locator(':focus')).toHaveCount(1); // foco continua dentro
  }
  await page.keyboard.press('Escape');
  await expect(abrir).toBeFocused();
});
```
Cubra: ordem de foco, foco visível, armadilhas, Esc, setas em widgets compostos, retorno do foco.

## 7. Outros testes automatizáveis

- Reflow: `page.setViewportSize({ width: 320, height: 800 })` e verificar ausência de rolagem
  horizontal (`document.documentElement.scrollWidth <= 320`), exceto em tabelas e mapas.
- Zoom e texto: aumentar `font-size` raiz para 200% e verificar sobreposição e corte.
- Preferências: `page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark', forcedColors:
  'active' })`.
- Estados dinâmicos: `getByRole('status')` contém a mensagem esperada.
- Testes de componente (Testing Library) com consultas por papel.

## 7a. Roteiro manual padrão

Todo plano entrega o roteiro manual junto do teste automatizado. Modelo mínimo, um bloco por
jornada:

1. **Preparação:** navegador, leitor de tela e versão, zoom, tamanho da janela.
2. **Passos numerados:** cada passo com a ação (tecla ou gesto), o resultado esperado e o que
   anotar (nome anunciado, papel, estado, posição do foco).
3. **Verificações fixas:** só teclado do início ao fim; foco visível e sem armadilha; zoom de 200% e
   400% sem perda de conteúdo; alto contraste do sistema; mensagens de sucesso e de erro anunciadas.
4. **Resultado:** passou, falhou ou não testado, com a evidência.

Se o público usa acionador, rastreamento ocular ou voz, acrescente um bloco por método e registre
que a aprovação por teclado não vale para eles.

## 8. Critérios de aprovação

**Projeto novo, não homologar enquanto houver**, sem justificativa e plano aprovados: violação
automática crítica ou séria conhecida no escopo principal; controle essencial sem nome; jornada
essencial impossível por teclado ou pelo método previsto; falha de foco que bloqueie a tarefa;
conteúdo essencial indisponível às tecnologias previstas; conteúdo não textual essencial sem
alternativa.

**Projeto existente:** registrar linha de base, não introduzir violações novas, plano incremental
para as antigas priorizando bloqueios, monitorar regressões.

## 9. Definition of Done de acessibilidade

A entrega pode ser descrita como validada **dentro do escopo testado** quando: requisitos
documentados; semântica adequada; jornadas prioritárias testadas; automatizados executados;
manuais realizados ou marcados como pendentes; violações corrigidas ou registradas; regressão
verificada; relatório e evidências disponíveis.

Nunca declare o produto "acessível" ou "em conformidade" só porque os testes automatizados
passaram.

## 10. Apps nativos

Plano equivalente com ferramentas da plataforma (ver `acessibilidade-mobile.md`). Playwright não
testa app nativo.
