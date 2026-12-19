# Testes, ferramentas, artigos e comunidades

**Verificação de links:** 19/12/2026  
**Objetivo:** apoiar a seleção de ferramentas, planejamento de testes e aprendizagem contínua.

## 1. Princípio de avaliação

Não existe uma ferramenta única que demonstre acessibilidade completa. Combine:

- análise automatizada;
- inspeção de estrutura semântica e árvore de acessibilidade;
- testes funcionais de teclado e outros métodos de entrada;
- teste manual com tecnologias assistivas reais;
- avaliação de conteúdo e compreensão;
- pesquisa e validação com pessoas com deficiência.

A cobertura depende do escopo, estados, tecnologia, conteúdo, plataforma, tecnologia assistiva e perfil de participação. Registre esses fatores no relatório.

## 2. Ferramentas de teste e desenvolvimento

### 2.1 Playwright + axe-core

- [Playwright — Accessibility testing](https://playwright.dev/docs/accessibility-testing)
- [axe-core](https://github.com/dequelabs/axe-core)
- [@axe-core/playwright](https://www.npmjs.com/package/@axe-core/playwright)

Use para incluir varreduras de problemas detectáveis em testes de interface e CI. A documentação do Playwright explica exemplos de análise, filtros e integração.

**Limite:** testes automatizados detectam somente parte das barreiras. O próprio Playwright recomenda combinar automatização com avaliação manual e testes inclusivos. Não desative regras para simplesmente deixar o pipeline verde; registre exceções com justificativa, responsável, prazo e risco.

### 2.2 Storybook Accessibility Addon

- [Storybook — Accessibility testing](https://storybook.js.org/docs/writing-tests/accessibility-testing)
- [Storybook Addon A11y](https://storybook.js.org/addons/@storybook/addon-a11y)

Use para verificar componentes isolados e diferentes estados/variantes durante desenvolvimento. O addon usa axe-core; o resultado deve ser lido como triagem automatizada e combinado com inspeção manual.

### 2.3 Testing Library

- [About Queries](https://testing-library.com/docs/queries/about/)
- [ByRole](https://testing-library.com/docs/queries/byrole/)

Priorize consultas como `getByRole` com `name`, `getByLabelText` para campos e consultas que reflitam a experiência da pessoa. Consultas por `testId` podem ser úteis para elementos sem representação semântica apropriada, mas não devem esconder falhas no nome ou papel acessível.

### 2.4 Android

- [Test your app's accessibility](https://developer.android.com/guide/topics/ui/accessibility/testing)
- [Test your app's accessibility (Views)](https://developer.android.com/guide/topics/ui/accessibility/testing-views)
- [Compose semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics)

A documentação descreve avaliação manual com TalkBack, Switch Access e Voice Access, além de verificações automáticas e testes com a árvore de semântica. Teste os métodos realmente usados pelo público; teclado ou toque não substituem teste com switch access.

### 2.5 WebAIM

- [WebAIM Quick Reference](https://webaim.org/resources/quickref/)
- [Designing for Screen Reader Compatibility](https://webaim.org/techniques/screenreader/)
- [Forms](https://webaim.org/techniques/forms/)
- [Contrast Checker](https://webaim.org/resources/contrastchecker/)

Material de consulta e artigos sobre estrutura, formulário, cor, conteúdo e leitor de tela. Verifique a data, o critério WCAG associado e o contexto antes de citar uma recomendação.

### 2.6 Outras ferramentas a avaliar conforme o projeto

- [Accessibility Insights](https://accessibilityinsights.io/): fluxos guiados de avaliação web e Windows.
- [WAVE](https://wave.webaim.org/): análise visual/estrutural de problemas detectáveis.
- [Pa11y](https://pa11y.org/): automação e integração de verificações em fluxos de trabalho.
- [axe DevTools](https://www.deque.com/axe/devtools/): ferramentas de análise da Deque; verificar condições de licença e recursos.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/): auditorias de qualidade e acessibilidade como apoio, não certificação.
- [Color contrast tools do W3C](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html): entendimento do critério e cálculo conforme escopo.

A Lira deve confirmar disponibilidade, licença, compatibilidade, manutenção e requisitos de execução antes de recomendar instalação. Não instalar ferramentas sem autorização quando houver alteração no ambiente da pessoa.

## 3. Plataformas, tecnologias assistivas e testes manuais

- [NV Access — NVDA](https://www.nvaccess.org/): leitor de tela NVDA para Windows.
- [Freedom Scientific — JAWS](https://www.freedomscientific.com/products/software/jaws/): leitor de tela JAWS.
- [Apple — VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover): leitor de tela no ecossistema Apple.
- [Android Accessibility](https://www.android.com/accessibility/): recursos de acessibilidade Android.
- [Microsoft Accessibility](https://www.microsoft.com/accessibility): recursos e documentação do ecossistema Microsoft.
- [W3C — How People with Disabilities Use the Web](https://www.w3.org/WAI/people-use-web/): tecnologias, estratégias e necessidades de pessoas com deficiência ao usar a web.
- [W3C — Tools and Techniques](https://www.w3.org/WAI/people-use-web/tools-techniques/): ferramentas e formas de interação.

Registre combinações exatas de navegador, sistema operacional, leitor de tela, versão, idioma, hardware e modo de navegação. Não descreva uma validação genérica como “testado com leitor de tela”.

## 4. Artigos e materiais para design e implementação

### 4.1 Design e descoberta de barreiras

- [The A11Y Project — Reviewing a design for accessibility](https://www.a11yproject.com/posts/reviewing-a-design-for-accessibility/): anotação de requisitos e inspeção de design antes do desenvolvimento.
- [GOV.UK — Accessibility strategy](https://design-system.service.gov.uk/accessibility/accessibility-strategy/): estratégia, evidências, priorização e registro de problemas.
- [USWDS — Accessibility](https://designsystem.digital.gov/accessibility/): testes com tecnologias assistivas, diferentes métodos de entrada, zoom, browsers e automação.
- [Microsoft Inclusive Design](https://inclusive.microsoft.design/): estrutura de design inclusivo e aprendizado a partir da diversidade humana.
- [CMS Design System — Patterns overview](https://design.cms.gov/patterns/overview/): explica a diferença entre componente e padrão completo, incorporando conteúdo e contexto de tarefa.
- [Frontend Patterns — Accessibility as a Foundation](https://frontendpatterns.dev/foundations/accessibility-as-a-foundation/): artigo sobre acessibilidade como decisão de arquitetura e contrato de componentes desde o início do desenvolvimento.
- [The A11Y Project — Content Style Guide](https://www.a11yproject.com/content-style-guide/): referência editorial para escrita sobre acessibilidade; adapte suas regras do inglês para português.

### 4.2 Conteúdo e acessibilidade cognitiva

- [W3C COGA — Making Content Usable](https://www.w3.org/TR/coga-usable/): padrões para estrutura, orientação, linguagem, atenção e memória.
- [The A11Y Project — Content Style Guide](https://www.a11yproject.com/content-style-guide/): princípios de estilo editorial e linguagem acessível.
- [Google — Write accessible documentation](https://developers.google.com/style/accessibility): estrutura, textos, links, imagens, tabelas e documentação.
- [Google — Write inclusive documentation](https://developers.google.com/style/inclusive-documentation): linguagem inclusiva e prevenção de vieses.
- [NHS — Standard for creating health content](https://service-manual.nhs.uk/content/standard-for-creating-health-content): conteúdo centrado em necessidades e linguagem acessível no contexto de saúde.
- [W3C Style Guide](https://w3c.github.io/style-guide/): tom factual, claro, inclusivo e respeitoso para documentação técnica. Algumas regras são específicas da escrita em inglês do W3C.
- [Microsoft Style Guide — Writing for All Abilities](https://learn.microsoft.com/en-us/style-guide/accessibility/writing-all-abilities): instruções que não presumem mouse, visão ou um único método de entrada.
- [Adobe Spectrum — Voice Framework](https://spectrum.adobe.com/content/voice-framework): metodologia que separa decisão de conteúdo, voz consistente, tom contextual e escolha de palavras, inclusive para ferramentas de escrita assistida por IA.

### 4.3 Desenvolvimento e padrões

- [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/): padrões de widgets e interação.
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility): documentação web técnica.
- [MagentaA11y GitHub](https://github.com/tmobile/magentaA11y): código, estrutura editorial e modelos de teste.
- [WebAIM](https://webaim.org/): artigos e práticas de implementação.
- [A11Y Style Guide](https://a11y-style-guide.com/style-guide/): biblioteca viva de padrões e exemplos de HTML/CSS para componentes de interface.
- [Accessible Web Components — Universidade de Pádua](https://mobilelab.math.unipd.it/projects/guide/accessible-web-components.html): 11 exemplos de erros e soluções em React e Angular; os trechos são parciais, não aplicativos prontos.
- [Scott O’Hara — Styled Form Controls](https://github.com/scottaohara/a11y_styled_form_controls): exemplos de controles de formulário e comparação de como são anunciados por leitores de tela.
- [Orange — SVG images accessibility](https://a11y-guidelines.orange.com/en/articles/accessible-svg/): artigo técnico sobre SVG decorativo e informativo, atualizado em 28/03/2025.
- [Smashing Magazine — A Complete Guide to Accessible Front-End Components](https://www.smashingmagazine.com/2021/03/complete-guide-accessible-front-end-components/): índice curado de componentes, ferramentas e exemplos; atualizado em 25/05/2022, então confira cada link.
- [Heydon Pickering — Inclusive Components](https://inclusive-components.design/about-the-project/): série de artigos que trata componentes comuns como padrões inclusivos.
- [Smashing Magazine — Inclusive Components](https://www.smashingmagazine.com/printed-books/inclusive-components/): livro sobre 12 componentes comuns com explicação aprofundada e código; publicação de 2019, validar APIs atuais.
- [web.dev — Learn Accessibility](https://web.dev/learn/accessibility/): trilha educacional para fundamentos de acessibilidade de desenvolvimento web.
- [WebAIM — Creating Accessible Forms](https://webaim.org/techniques/forms/): rótulos, instruções, ordem de navegação por teclado e grupos de controles. A página consultada indica atualização em 16/04/2020; conferir orientações atuais quando houver dúvidas de API.
- [Smashing Guide to Accessibility](https://www.smashingmagazine.com/guides/accessibility/): índice de artigos sobre experiências equivalentes, imagens, SVG, componentes e uso por teclado/tecnologia assistiva.

## 5. Comunidades e espaços de discussão

Use comunidades para recolher experiências, casos de compatibilidade, dúvidas e contexto de uso. Registros de fórum não substituem especificação nem prova de funcionamento universal.

- [The A11Y Project](https://www.a11yproject.com/): projeto comunitário com artigos, checklist, recursos e contribuições.
- [A11Y Slack Community](https://accessibility.github.io/a11yslack/): comunidade de conversa sobre acessibilidade; consultar regras, acesso e canais disponíveis.
- [Stack Overflow — accessibility](https://stackoverflow.com/questions/tagged/accessibility): dúvidas técnicas, respostas e exemplos; verificar data, versões e feedback posterior.
- [WP Accessibility Knowledge Base — Education & Discussion Groups](https://wpaccessibility.org/docs/start/training/discussion/): índice de materiais de formação, grupos de discussão e canais de comunidade, incluindo grupos no Slack. Verifique acesso, atividade e regras atuais de cada comunidade antes de recomendar participação.
- [W3C WAI — Participate](https://www.w3.org/WAI/participate/): formas de participação nas iniciativas do W3C.
- [W3C COGA Task Force](https://www.w3.org/WAI/about/groups/task-forces/coga/): trabalho sobre necessidades cognitivas e de aprendizagem.
- [Movimento Web para Todos](https://mwpt.com.br/): mobilização brasileira em acessibilidade digital.
- [Centro Tecnológico de Acessibilidade do IFRS](https://cta.ifrs.edu.br/): material técnico em português.
- [Inclusive Design 24](https://inclusivedesign24.org/): palestras e aprendizagem sobre design inclusivo e acessibilidade.
- [WebAIM Discussion List](https://webaim.org/discussion/): arquivo histórico para consulta. A lista foi encerrada em agosto de 2025; não apresentar como fórum ativo.

## 6. Como verificar relatos de fórum e artigos

- Procure a versão e data do produto citado.
- Diferencie a experiência individual de uma condição reproduzível.
- Procure confirmação de outras pessoas e, quando possível, uma issue oficial, bug tracker ou documentação.
- Reproduza em ambiente de teste antes de sugerir workaround.
- Não exponha dados pessoais de quem publicou o relato.
- Não presuma que um comportamento de uma tecnologia assistiva representa todas as versões ou pessoas.
- Se houver divergência entre documentação e comportamento observado, registre ambos e investigue a diferença.

## 7. Modelo de evidência em relatório

```markdown
## Evidência de acessibilidade

- Componente/fluxo:
- Plataforma e versão:
- Navegador e versão:
- Tecnologia assistiva e versão:
- Método de entrada:
- Estado testado:
- Pré-condições:
- Passos executados:
- Resultado esperado:
- Resultado observado:
- Evidência (captura, gravação, log ou relato):
- Fonte ou padrão consultado:
- Limitações e itens não testados:
```
