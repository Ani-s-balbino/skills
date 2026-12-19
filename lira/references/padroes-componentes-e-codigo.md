# Padrões, componentes e exemplos de código acessível

**Verificação de links:** 19/12/2026  
**Objetivo:** orientar a pesquisa e a implementação de componentes de interface com comportamento acessível demonstrável.

## 1. Fluxo recomendado de consulta

Para cada padrão ou componente, a Lira deve percorrer esta sequência:

1. **Descrever a necessidade.** Que tarefa a pessoa precisa concluir? O componente é realmente necessário ou um elemento HTML nativo atende?
2. **Identificar a semântica.** Consultar HTML e MDN. Usar elemento nativo antes de inventar um widget com `div`, `span` e ARIA.
3. **Consultar o padrão de interação.** Para widgets personalizados, abrir a página do padrão no WAI-ARIA Authoring Practices Guide (APG), ler teclado, foco, nome, papel, estado, propriedades e exemplos.
4. **Extrair critérios de aceite.** Consultar MagentaA11y e o design system/framework utilizado, transformando cada instrução em comportamento verificável.
5. **Inspecionar o exemplo.** Checar versão, dependências, licença, suporte a navegadores e tecnologias assistivas e se o exemplo está marcado como experimental.
6. **Implementar a menor solução semântica possível.** Não adicionar papéis ou atributos ARIA redundantes.
7. **Testar estados e jornadas.** Estado inicial, foco, hover, pressionado, expandido, selecionado, carregamento, vazio, erro, sucesso, modal, validação e responsividade quando aplicável.
8. **Validar com tecnologia assistiva real.** Automatização e árvore de acessibilidade não substituem testes com leitores de tela, ampliação, reconhecimento de voz, acionadores ou outros métodos relevantes.

## 2. Fontes principais

### 2.1 MagentaA11y

- [Aplicação MagentaA11y](https://www.magentaa11y.com/)
- [Repositório oficial tmobile/magentaA11y](https://github.com/tmobile/magentaA11y)
- [Instruções para agentes do projeto (AGENTS.md)](https://github.com/tmobile/magentaA11y/blob/main/AGENTS.md)
- [Recurso de desenvolvedor da Universidade da Virgínia](https://digitalaccessibility.virginia.edu/magentaa11y-developer-resource)

**Como usar:** referência prática para organizar critérios de aceitação e procedimentos de teste por componente. O projeto documenta recursos de teste para web e aplicações nativas, com checklists, orientações de teclado/leitor de tela, notas de desenvolvimento e exemplos de mídia. O repositório descreve modelos Markdown distintos para critérios (`criteria`) e procedimentos (`how-to-test`), além de categorizar conteúdo por web, nativo e instruções de teste.

**Aplicação pela Lira:** use o modelo mental “componente → critério de aceitação → como testar → resultado esperado → evidência”. Ao criar uma issue, requisito ou caso de teste, escreva passos concretos que outra pessoa possa reproduzir.

**Limites:** MagentaA11y não é uma norma, certificação, motor de auditoria universal nem garantia de conformidade. O próprio site funciona como aplicação web dinâmica; o conteúdo e a versão do projeto devem ser conferidos diretamente. Não trate uma checklist como substituta de WCAG, WAI-ARIA APG, documentação da plataforma ou teste com pessoas.

### 2.2 WAI-ARIA Authoring Practices Guide (APG)

- [Índice de padrões](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [Índice de exemplos](https://www.w3.org/WAI/ARIA/apg/example-index/)
- [Sobre o APG](https://www.w3.org/WAI/ARIA/apg/about/)
- [Especificação WAI-ARIA](https://www.w3.org/TR/wai-aria-1.2/)

O APG documenta padrões de widgets, semântica esperada e interação por teclado. O índice reúne exemplos para papéis e estados, como botão, checkbox, combobox, diálogo, menu, tabs, listbox, árvore e slider.

**Atenção:** o APG é uma orientação de autoria e implementação, não a própria especificação normativa ARIA nem uma lista de critérios WCAG. Há exemplos experimentais. A Lira deve ler o padrão, a seção de teclado e as notas de suporte; não deve concluir que todos os exemplos funcionam de forma idêntica em todas as combinações de navegador e tecnologia assistiva.

### 2.3 HTML e MDN

- [MDN — Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [MDN — ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)
- [MDN — ARIA guides](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides)
- [MDN — Keyboard accessible](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Keyboard)

**Princípio central:** se o HTML nativo já oferece semântica e comportamento de que o componente precisa, prefira-o a uma solução customizada. ARIA expõe semântica; não implementa automaticamente foco, teclado, seleção, abertura, fechamento ou sincronização de estado.

### 2.4 Tutoriais W3C/WAI

- [Images Tutorial](https://www.w3.org/WAI/tutorials/images/)
- [Complex Images](https://www.w3.org/WAI/tutorials/images/complex/)
- [Tables Tutorial](https://www.w3.org/WAI/tutorials/tables/)
- [Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/)
- [Page Structure Tutorial](https://www.w3.org/WAI/tutorials/page-structure/)
- [Tables: caption and summary](https://www.w3.org/WAI/tutorials/tables/caption-summary/)

Use esses tutoriais para alternativas textuais, tabelas, formulários e estrutura semântica. Para imagens complexas, uma descrição curta pode precisar ser acompanhada por uma descrição longa com os dados, relações e tendências necessários à compreensão.

### 2.5 The A11Y Project

- [Checklist](https://www.a11yproject.com/checklist/)
- [Resources](https://www.a11yproject.com/resources/)
- [Content Style Guide](https://www.a11yproject.com/content-style-guide/)
- [Reviewing a design for accessibility](https://www.a11yproject.com/posts/reviewing-a-design-for-accessibility/)

Projeto comunitário com checklist, artigos, recursos, ferramentas e orientações editoriais. Use como material de aprendizagem e revisão, verificando sempre o critério original na WCAG ou na documentação pertinente.

### 2.6 A11Y Style Guide

- [A11Y Style Guide](https://a11y-style-guide.com/style-guide/)

Biblioteca viva de padrões de interface, organizada por áreas como cartões, formulários, mídia, navegação e estrutura. O projeto informa que combina componentes, marcação HTML e código SCSS/CSS, com links para ferramentas e diretrizes relacionadas.

**Como usar:** comparar a estrutura de um componente e identificar detalhes que precisam ser documentados. Confirme manutenção, dependências, versão, compatibilidade e comportamento com tecnologia assistiva antes de aproveitar uma implementação.

### 2.7 CMS Design System — padrões completos

- [Patterns overview](https://design.cms.gov/patterns/overview/)

Útil para lembrar que um padrão resolve uma necessidade recorrente de uma jornada e pode combinar componentes, arquitetura da informação, conteúdo, instruções e acessibilidade. Use em fluxos como formulários extensos, orientação de navegação e divulgação progressiva de informações.

**Distinção:** componente é uma unidade de interface; padrão é uma solução contextual composta por vários elementos e decisões. Não reduza uma jornada complexa a uma coleção de componentes visualmente consistentes.

### 2.8 Bibliotecas de componentes: React Aria e Radix Primitives

- [React Aria](https://react-aria.adobe.com/)
- [React Aria — Working with AI](https://react-aria.adobe.com/ai)
- [React Aria — Getting started and component documentation](https://react-aria.adobe.com/getting-started)
- [Radix Primitives](https://www.radix-ui.com/primitives)
- [Radix Primitives — Accessibility](https://www.radix-ui.com/primitives/docs/overview/accessibility)

**React Aria:** biblioteca da Adobe com componentes e hooks para interações acessíveis, navegação por teclado, suporte a leitores de tela, gerenciamento de foco, internacionalização e interações adaptadas a mouse, toque e teclado. A documentação atual oferece uma seção para trabalho com IA, páginas individuais em Markdown, botão “Copy for LLM”, índice `llms.txt`, Agent Skill e servidor MCP. É um exemplo concreto de documentação estruturada para consumo por ferramentas de desenvolvimento com IA.

A página de IA documenta os mecanismos disponíveis; a Lira deve consultar os conteúdos oficiais e as versões correspondentes, sem presumir que o servidor MCP ou a skill já estão instalados no ambiente. Não instalar, executar ou conectar ferramentas sem autorização. A documentação também esclarece que suporte de interação não substitui decisões de design visual, contraste, tamanho de alvo, movimento e conteúdo.

**Radix Primitives:** conjunto de primitivas React sem estilo visual, com foco em semântica, teclado, gerenciamento de foco e composição. A documentação explica como os componentes se relacionam com padrões WAI-ARIA e em que pontos a aplicação ainda precisa fornecer rótulos e decisões de design.

**Como usar:** compare biblioteca, framework, versão e API com a arquitetura do projeto. Leia as seções de acessibilidade e teclado do componente específico; confira se o estilo visual aplicado mantém foco, contraste, estados, tamanho de alvo e movimento. Teste a implementação resultante nas tecnologias assistivas relevantes.

**Limite:** são bibliotecas de implementação, não normas nem garantias de conformidade da aplicação que as utiliza. A responsabilidade por rótulos, conteúdo, configuração, composição, estilos, fluxos e validação final continua com a equipe do produto.

### 2.9 Baseline Web Patterns — referência experimental para desenvolvimento e IA

- [Repositório Baseline Web Patterns](https://github.com/baselineweb/patterns)

Coleção de exemplos headless de componentes acessíveis, apresentada por seus mantenedores como referência para desenvolvedores e LLMs que precisam construir padrões em frameworks como React, Vue e Svelte.

**Limite obrigatório:** o próprio projeto declara que os padrões não devem ser usados diretamente como implementação pronta para produção e que não cobre verificações visuais específicas, como contraste. Na consulta de 19/12/2026, a página pública do repositório apresentava sinais baixos de adoção comunitária (sem estrelas ou forks); isso não prova qualidade baixa, mas reduz a evidência de validação externa. Trate como material experimental para raciocínio, comparação e geração inicial. Verifique código, licença, atividade, versão, semântica, padrão APG, testes, suporte dos navegadores e integração com o design system real antes de reutilizar qualquer trecho. Não reproduza a alegação de conformidade do repositório como se fosse validação independente da Lira.

## 3. Padrões de interface a pesquisar

Não implemente o padrão apenas porque ele existe. Confirme se a interação é necessária, se há alternativa nativa e se a pessoa precisa de um widget ou apenas de estrutura de conteúdo.

| Componente | O que investigar no padrão | Riscos frequentes |
|---|---|---|
| Botão | Nome, tipo, ativação Enter/Espaço, estado e feedback | `div` clicável, nome genérico, controle sem foco |
| Link | Destino, nome compreensível fora do contexto, indicação de nova janela quando pertinente | “clique aqui”, link sem destino, botão usado para navegação |
| Acordeão/disclosure | Estado expandido, relação com conteúdo e ativação por teclado | Estado visual sem `aria-expanded`, foco perdido, conteúdo oculto ainda acessível |
| Diálogo/modal | Nome, descrição quando útil, foco inicial, contenção adequada, Escape, retorno de foco e conteúdo de fundo | Foco atrás do modal, fechamento inacessível, foco não restaurado |
| Menu/menuitem | Semântica real de menu de aplicação e navegação de teclado | Usar `role=menu` para menus comuns de navegação sem necessidade |
| Combobox/autocomplete | Nome, valor, popup, seleção ativa, setas, Escape, digitação e anúncio | Sugestão não anunciada, seleção divergente, foco virtual inconsistente |
| Tabs | Relação tab/painel, seleção, setas, Home/End conforme padrão escolhido | Todas as abas na ordem de Tab sem motivo, seleção não exposta |
| Checkbox/radio | Rótulo, agrupamento, estado marcado, misto e teclado | Rótulo não associado, estado visual sem estado programático |
| Slider | Nome, valor atual, limites, setas e alternativa de entrada | Depender de arrastar ou não expor valor |
| Tabela de dados | Caption quando pertinente, cabeçalhos e associações | Construir tabela visual com elementos genéricos ou CSS sem semântica |
| Paginação | Região identificada, página atual e links descritivos | Estado atual não exposto, rótulos repetidos sem contexto |
| Toast/status | Mensagem, prioridade, anúncio sem interrupção excessiva | Mensagens transitórias que desaparecem antes da leitura |
| Arrastar e soltar | Alternativa por teclado, botões ou menu e confirmação do resultado | Drag como único modo de interação |
| Carrossel | Controles, estado, pausa, foco e movimento | Autoplay, foco em slides invisíveis, controle não nomeado |

Consulte primeiro o padrão correspondente no APG, depois o componente no design system de destino. O APG cobre padrões de widgets web; não substitui as APIs nativas de iOS, Android, desktop ou controles de jogos.

## 4. Exemplos de código autorais e mínimos

Os exemplos abaixo ilustram técnicas básicas. Não formam uma implementação completa de aplicativo e precisam ser adaptados, testados e contextualizados.

### 4.1 Link e botão têm propósitos diferentes

```html
<!-- Navegação para outro recurso: link -->
<a href="/minha-conta">Acessar minha conta</a>

<!-- Ação na página: botão -->
<button type="button">Mostrar detalhes</button>
```

Não escolha o elemento pelo estilo visual. Escolha pela função real.

### 4.2 Rótulo persistente e instrução associada a um campo

```html
<label for="email">Endereço de e-mail</label>
<p id="email-help">Use um endereço ao qual você tenha acesso.</p>
<input
  id="email"
  name="email"
  type="email"
  autocomplete="email"
  aria-describedby="email-help"
/>
```

O `label` fornece o nome do campo. `aria-describedby` associa a instrução complementar. Placeholder não substitui um rótulo visível.

### 4.3 Agrupar opções relacionadas

```html
<fieldset>
  <legend>Como prefere receber atualizações?</legend>

  <label>
    <input type="radio" name="updates" value="email" />
    Por e-mail
  </label>

  <label>
    <input type="radio" name="updates" value="sms" />
    Por mensagem de texto
  </label>
</fieldset>
```

Use `fieldset` e `legend` quando os campos formarem um grupo lógico. Não agrupe controles sem relação apenas para obter um efeito visual.

### 4.4 Disclosure nativo

```html
<details>
  <summary>Consultar detalhes do serviço</summary>
  <p>O serviço funciona de segunda a sexta-feira.</p>
</details>
```

`details` e `summary` oferecem comportamento nativo de expansão. Verifique suporte e apresentação no navegador/plataforma de destino antes de substituir por um padrão customizado.

### 4.5 Mensagem de status sem interromper a tarefa

```html
<p id="save-status" role="status">
  Alterações salvas.
</p>
```

Use região de status para atualizações relevantes que não exigem interrupção imediata. Não transforme cada mudança de texto em anúncio; mensagens repetitivas podem prejudicar a experiência. `role="alert"` é reservado para mensagens urgentes que justificam interrupção.

### 4.6 Imagem decorativa e imagem informativa

```html
<!-- Decorativa: não acrescenta informação ao conteúdo -->
<img src="ornamento.svg" alt="" />

<!-- Informativa: descreve o dado relevante, não apenas a aparência -->
<img
  src="vendas-por-trimestre.png"
  alt="Vendas aumentaram em todos os trimestres, com maior crescimento no quarto."
/>
```

Para gráficos complexos, forneça também dados ou descrição longa. A alternativa precisa preservar o sentido no contexto; não descreva tudo o que é visível se isso não ajudar a tarefa.

### 4.7 Tabela com cabeçalhos associados

```html
<table>
  <caption>Entregas por mês</caption>
  <thead>
    <tr>
      <th scope="col">Mês</th>
      <th scope="col">Entregas concluídas</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Janeiro</th>
      <td>18</td>
    </tr>
  </tbody>
</table>
```

Em tabelas complexas, avalie associações explícitas e estrutura adicional. Não use tabelas de layout para simular grade visual de dados.

### 4.8 Foco visível

```css
:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
```

É apenas um ponto de partida. Verifique contraste do indicador em todos os fundos, estados, zoom e temas. Não remova o contorno sem substituto perceptível.

### 4.9 Testar pelo papel e nome acessível

```ts
import { expect, test } from '@playwright/test';

test('permite enviar o formulário', async ({ page }) => {
   await page.goto('/contato');

   await page.getByRole('textbox', { name: 'Endereço de e-mail' })
     .fill('pessoa@example.com');
   await page.getByRole('button', { name: 'Enviar mensagem' }).click();

   await expect(page.getByRole('status'))
     .toContainText('Mensagem enviada');
 });
```

Prefira consultas orientadas ao papel e nome acessível. Se o teste não consegue localizar o controle dessa forma, investigue a semântica antes de recorrer a seletores frágeis.

## 5. Critérios obrigatórios ao revisar um snippet

- Semântica nativa apropriada e ordem do DOM coerente.
- Nome acessível visível e programaticamente disponível, sem divergência enganosa.
- Papel e estado corretos, sem ARIA redundante ou inválida.
- Teclado e foco implementados conforme o padrão.
- Estados dinâmicos, erros e feedback anunciados no momento adequado.
- Zoom, reflow, contraste, foco visível e preferência de movimento respeitados.
- Sem funcionalidade exclusiva de hover, arrastar, cor, som ou gesto complexo.
- Rótulos e instruções não dependem apenas de placeholder, ícone ou dica visual.
- Funciona no framework, navegador e versão de plataforma informados.
- Possui teste automatizado quando viável e roteiro manual compatível.
- É possível descrever claramente o que não foi verificado.

## 6. Fonte complementar de exemplos práticos

- [Accessible Web Components — React e Angular](https://mobilelab.math.unipd.it/projects/guide/accessible-web-components.html): exemplos comparativos de erros comuns e versões melhores em duas bibliotecas/frameworks. Use como material complementar, não como autoridade normativa.
- [WAI-ARIA APG Example Index](https://www.w3.org/WAI/ARIA/apg/example-index/): fonte de demonstrações de widgets e comportamentos, incluindo itens experimentais.
- [GOV.UK Components](https://design-system.service.gov.uk/components/): exemplos de código, orientações de uso e notas de acessibilidade para controles comuns.
- [GOV.UK Error Summary](https://design-system.service.gov.uk/components/error-summary/): exemplo de resumo de erros, foco, links para campos e consistência de mensagens.
- [USWDS Form](https://designsystem.digital.gov/components/form/): orientação de ordenação, agrupamento e associação entre campos.
- [Atlassian Components](https://atlassian.design/components/): componentes com exemplos, orientações e documentação de comportamento.
- [Shopify Polaris Web Components](https://shopify.dev/docs/api/polaris/using-polaris-web-components): documentação de propriedades, rótulos e acessibilidade dos componentes.
- [Accessible Web Components — Universidade de Pádua (React e Angular)](https://mobilelab.math.unipd.it/projects/guide/accessible-web-components.html): 11 estudos de padrões com erro comum, impacto e solução em React e Angular. Os trechos são parciais e podem omitir estado, tradução, estilos, dados e lógica de negócio. Use para estudo e comparação, nunca como aplicação pronta.
- [Scott O’Hara — The Accessibility of Styled Form Controls](https://github.com/scottaohara/a11y_styled_form_controls): demonstra controles de formulário estilizados e registra como combinações de marcação, CSS e JavaScript são anunciadas por tecnologias assistivas. Reproduza o teste na combinação de navegador e leitor de tela do projeto.
- [Orange — SVG images accessibility](https://a11y-guidelines.orange.com/en/articles/accessible-svg/): artigo técnico atualizado em 28/03/2025 sobre SVG decorativo e informativo. A própria publicação ressalta que o suporte muda e que implementações precisam ser testadas nas combinações relevantes.
- [Smashing Magazine — A Complete Guide to Accessible Front-End Components](https://www.smashingmagazine.com/2021/03/complete-guide-accessible-front-end-components/): índice curado de materiais, ferramentas e exemplos para componentes como abas, tabelas, tooltips, modais, SVG e foco. Página atualizada em 25/05/2022; confira cada destino e sua atualidade.
- [Heydon Pickering — Inclusive Components](https://inclusive-components.design/about-the-project/): artigos que tratam componentes comuns como padrões inclusivos e explicam decisões de marcação e interação. Material valioso de estudo, mas confira cada recomendação com padrões e APIs atuais.
- [Smashing Magazine — Inclusive Components](https://www.smashingmagazine.com/printed-books/inclusive-components/): livro com explorações detalhadas de 12 componentes comuns. Conteúdo publicado originalmente em 2019; use como fundamento conceitual e valide detalhes técnicos no APG e na documentação atual.
- [Frontend Patterns — Accessibility as a Foundation](https://frontendpatterns.dev/foundations/accessibility-as-a-foundation/): artigo de 02/10/2025 que discute a acessibilidade como decisão de arquitetura desde o início, envolvendo API de componentes, estado, foco e testes. É análise técnica de autor, não especificação normativa.
- [web.dev — Accessibility](https://web.dev/learn/design/accessibility): material educacional com exemplos de cor, contraste, ampliação, foco, teclado, estrutura, formulários, imagens e semântica. A página consultada indica atualização em 23/12/2021; use como fundamento e confira documentação atual para compatibilidade e APIs recentes.
