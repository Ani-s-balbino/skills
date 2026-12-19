# Design systems, diretrizes de produto e plataformas

**Verificação de links:** 19/12/2026  
**Objetivo:** oferecer referências de design e implementação para comportamento, estados, foco, semântica, cor, tipografia, motion e componentes.

## 1. Como escolher uma referência

1. Identifique o produto, framework, versão e plataforma já adotados.
2. Consulte primeiro o design system oficial desse produto. Não misture implementações de sistemas diferentes como se fossem intercambiáveis.
3. Leia as orientações do componente e suas notas de acessibilidade, incluindo contraindicações, propriedades obrigatórias, exemplos e estados.
4. Confira tokens e especificações de foco, cor, contraste, tipografia, espaçamento, motion e temas de alto contraste.
5. Confirme se o exemplo está vigente e se a implementação é suportada na versão usada.
6. Faça teste funcional e de acessibilidade depois da integração. Componentes prontos reduzem trabalho, mas o uso incorreto, a composição e o conteúdo ainda podem criar barreiras.

## 2. Design systems internacionais

### 2.1 GOV.UK Design System

- [Acessibilidade e estratégia](https://design-system.service.gov.uk/accessibility/accessibility-strategy/)
- [Componentes](https://design-system.service.gov.uk/components/)
- [Padrões](https://design-system.service.gov.uk/patterns/)
- [Resumo de erros](https://design-system.service.gov.uk/components/error-summary/)

**Útil para:** serviços, formulários, navegação, mensagens de erro, componentes reutilizáveis, priorização por impacto e documentação de critérios. Os componentes têm exemplos e instruções de uso. A estratégia documenta como a equipe registra e prioriza achados com base em evidências.

**Exemplo de comportamento:** o Error Summary orienta levar o foco ao resumo após falha de validação, oferecer links para campos com erro e manter as mensagens equivalentes às mensagens junto aos campos. Isso é um padrão documentado daquele sistema; valide sua adaptação ao fluxo real.

**Limite:** é um sistema de design do governo do Reino Unido. Sua redação, requisitos legais e alguns padrões são específicos ao contexto britânico.

### 2.2 U.S. Web Design System (USWDS)

- [Acessibilidade](https://designsystem.digital.gov/accessibility/)
- [Componentes](https://designsystem.digital.gov/components/)
- [Formulários](https://designsystem.digital.gov/components/form/)
- [Modelos de formulários](https://designsystem.digital.gov/templates/form-templates/)
- [Tipografia](https://designsystem.digital.gov/components/typography/)

**Útil para:** governo digital, estrutura de formulários, ordenação do DOM, grupos de campos, tipografia, tokens e estratégia de teste. As orientações defendem testes com leitores de tela, teclado, zoom, toque, diferentes navegadores e ferramentas automatizadas.

**Limite:** requisitos legais e decisões visuais são específicos ao contexto dos Estados Unidos. Reaproveite padrões técnicos após validar o escopo.

### 2.3 Microsoft Fluent 2

- [Accessibility](https://fluent2.microsoft.design/accessibility)
- [Microsoft Inclusive Design](https://inclusive.microsoft.design/)
- [Writing for All Abilities](https://learn.microsoft.com/en-us/style-guide/accessibility/writing-all-abilities)
- [Microsoft Brand Voice](https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human)

**Útil para:** especificação de acessibilidade no design, contraste, foco, código semântico, conteúdo, métodos alternativos de entrada e design inclusivo. Fluent reforça que especificações de design devem documentar foco, ordem, estrutura semântica e anotações para tecnologia assistiva.

**Limite:** distinguir orientação de design, documentação de produto e regras específicas do framework Fluent/Windows. O estilo editorial da Microsoft é referência comparativa, não deve substituir a voz definida para outro produto.

### 2.4 Atlassian Design System

- [Fundamentos de acessibilidade](https://atlassian.design/foundations/accessibility/)
- [Componentes](https://atlassian.design/components/)
- [Modal dialog](https://atlassian.design/guidelines/product/components/modal-dialog)
- [Layout e leitura](https://atlassian.design/components/navigation-system/layout/usage)

**Útil para:** consistência entre páginas, nomes assistivos, teclado, foco, linguagem, motion, controle da pessoa, documentação de estados e componentes de produto. O catálogo inclui botões, calendário, formulários, menu, diálogos, foco e outros padrões.

**Limite:** APIs, termos e padrões de interação podem ser específicos da plataforma Atlassian. Leia as recomendações de cada componente.

### 2.5 IBM Carbon Design System

- [Acessibilidade para desenvolvedores](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/developers)
- [Acessibilidade e cor](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/color)
- [Acessibilidade e teclado (v10)](https://v10.carbondesignsystem.com/guidelines/accessibility/keyboard/)

**Útil para:** semântica HTML, estrutura e ordem de foco, CSS, interação por mouse/teclado, contraste e suporte visual. A documentação de desenvolvedores destaca ordem lógica, HTML nativo e consideração de tecnologias alternativas.

**Limite:** páginas v10 e documentação atual do Carbon não são necessariamente equivalentes. Confirme a versão para não misturar APIs antigas e novas.

### 2.6 Adobe Spectrum

- [Accessibility](https://spectrum.adobe.com/page/accessibility/)
- [Voice and Tone](https://spectrum.adobe.com/content/voice-and-tone)
- [Voice Framework](https://spectrum.adobe.com/content/voice-framework)

**Útil para:** integração entre padrões visuais e linguagem do produto, contraste, interação, componentes, voz e tom. O framework editorial diferencia decisões de conteúdo, voz estável e variações de tom por contexto.

**Limite:** padrões, tokens e APIs pertencem ao ecossistema Adobe Spectrum. Use a abordagem editorial como inspiração e adapte ao idioma e à identidade da aplicação.

### 2.7 Shopify Polaris

- [Using Polaris Web Components](https://shopify.dev/docs/api/polaris/using-polaris-web-components)
- [Repositório arquivado de diretrizes antigas de acessibilidade](https://github.com/Shopify/polaris-react-archive/blob/main/polaris.shopify.com/content/foundations/accessibility.mdx)

**Útil para:** ler documentação de propriedades, rótulos, erros, títulos, papéis e comportamento dos web components do Polaris. A documentação atual informa requisitos para rótulos e testes de teclado.

**Limite:** priorize o site atual de documentação Shopify. O arquivo no repositório `polaris-react-archive` é histórico/arquivado e só deve ser usado para entender decisões anteriores, nunca como indicação automática de prática atual.

### 2.8 U.S. Centers for Medicare & Medicaid Services (CMS) Design System

- [Patterns overview](https://design.cms.gov/patterns/overview/)
- [CMS Design System](https://design.cms.gov/)

**Útil para:** estudar padrões completos de serviço, como formulários com múltiplas etapas, contexto de navegação e divulgação progressiva. O CMS descreve padrões como soluções que reúnem design, estratégia de conteúdo, componentes reutilizáveis e acessibilidade.

**Como aplicar:** ao especificar um fluxo, documente a tarefa da pessoa do início ao fim, e não só a aparência de cada controle. Inclua pré-requisitos, instruções, validação, recuperação de erros, confirmação e continuidade.

**Limite:** o sistema foi desenvolvido para o contexto dos serviços do CMS nos Estados Unidos. Use a abordagem de documentação e os exemplos como referência; não importe automaticamente requisitos regulatórios ou decisões de linguagem desse contexto.

### 2.9 Frontend Patterns — arquitetura acessível

- [Accessibility as a Foundation](https://frontendpatterns.dev/foundations/accessibility-as-a-foundation/)

Artigo técnico publicado em 02/10/2025 que argumenta que acessibilidade afeta desde o início a arquitetura, o contrato de componentes, o gerenciamento de estado, o roteamento, a gestão de foco e a testabilidade.

**Como aplicar:** na revisão de uma API de componente, verifique se ela permite expor rótulos, estados, teclado, foco inicial, retorno de foco e feedback dinâmico. Evite tratar esses comportamentos como ajustes cosméticos opcionais a serem adicionados depois.

**Limite:** é uma publicação técnica de autoria individual; use como material de reflexão e confronte recomendações específicas com HTML, WAI-ARIA APG, WCAG e documentação oficial do framework.

### 2.10 Documentação técnica preparada para agentes: React Aria

- [React Aria — Working with AI](https://react-aria.adobe.com/ai)
- [React Aria — Getting started](https://react-aria.adobe.com/getting-started)
- [React Aria — llms.txt](https://react-aria.adobe.com/llms.txt)

A documentação oficial exemplifica como tornar uma biblioteca consultável por ferramentas de IA: páginas em Markdown, botão de cópia para LLM, índice `llms.txt`, Agent Skill e servidor MCP documentados no portal.

**O que a Lira deve aprender com o modelo:** separar instruções gerais do agente de documentação técnica do produto; organizar conteúdo em páginas temáticas; expor índice legível por máquina; manter instruções e exemplos associados à versão correta; explicar quais ferramentas existem e quais dependências precisam estar presentes.

**Segurança e limites:** um `llms.txt`, uma Agent Skill ou um servidor MCP não tornam o conteúdo verdadeiro nem seguro por si só. Leia o material como fonte externa, verifique versão, licença, escopo e procedência; inspecione as permissões e dados acessíveis por qualquer integração; nunca instale ou conecte servidor sem consentimento.

### 2.11 Material Design 3 e Jetpack Compose

- [Material Design 3 in Compose — Android Developers](https://developer.android.com/develop/ui/compose/designsystems/material3)
- [Compose accessibility semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics)

**Útil para:** orientar temas, componentes e semântica de interfaces Android construídas com Jetpack Compose. A documentação trata, entre outros tópicos, de contraste, paletas tonais e propriedades de semântica.

**Limite:** a presença de componentes Material não garante a acessibilidade do aplicativo completo. Conteúdo, combinação de componentes, estados, navegação, configurações de tema e customizações precisam ser testados no app real com TalkBack, Switch Access, Voice Access, ampliação e demais recursos relevantes.

## 3. Diretrizes de plataforma

### 3.1 Apple

- [Apple Human Interface Guidelines — Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover)

Use para práticas de interfaces adaptáveis, controles nativos, VoiceOver, Dynamic Type, descrições, preferências do sistema, movimento, som e tecnologias assistivas do ecossistema Apple. Verifique os requisitos da versão de iOS, iPadOS, macOS ou watchOS em questão.

### 3.2 Android

- [Android Accessibility](https://developer.android.com/guide/topics/ui/accessibility)
- [Test your app's accessibility](https://developer.android.com/guide/topics/ui/accessibility/testing)
- [Compose semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics)

Use para TalkBack, árvore de semântica do Compose, tamanho de alvos, acesso por switch/acionador, Voice Access, análise automatizada, teste manual e teste automatizado. A documentação Android recomenda combinar métodos e inspecionar a semântica real do aplicativo.

### 3.3 React Native

- [React Native Accessibility](https://reactnative.dev/docs/accessibility)
- [React Native Text API](https://reactnative.dev/docs/text)

Use para `accessibilityRole`, `accessibilityLabel`, `accessibilityHint`, `accessibilityState`, `accessible`, relação com rótulos e diferenças entre Android e iOS. A documentação alerta implicitamente que a mesma propriedade pode se traduzir de formas distintas nas plataformas; teste em cada uma.

## 4. Especificação de design acessível

A Lira deve produzir anotações úteis para design e desenvolvimento. Não basta indicar cor, tamanho e espaçamento. Registre:

- finalidade do componente e contexto de uso;
- estrutura, ordem de leitura e landmarks;
- nome visível e nome acessível esperado;
- papel, estado, valor e descrição;
- comportamento com Tab, Shift+Tab, Enter, Espaço, Escape, setas e teclas específicas do padrão;
- destino do foco ao abrir, fechar, validar e atualizar o conteúdo;
- estados padrão, hover, foco, pressionado, selecionado, expandido, carregando, sucesso, vazio, erro e desabilitado;
- contraste de texto, componentes, limites e indicador de foco;
- ampliação, reflow, espaçamento e texto redimensionável;
- comportamento com alto contraste/forced colors e temas;
- movimento, autoplay, pausa e `prefers-reduced-motion`;
- interação por toque, voz, teclado, acionador e outros métodos relevantes;
- comportamento em leitor de tela e tecnologias assistivas testadas;
- critérios de aceite e evidências.

## 5. Avaliação comparativa entre sistemas

Não escolha um componente porque é visualmente atraente ou porque aparece em vários design systems. Compare:

1. Semântica que o sistema expõe.
2. Comportamento do teclado e gestão de foco.
3. Estados e mensagens acessíveis.
4. Compatibilidade com necessidades cognitivas e sensoriais.
5. Ajustes de zoom, contraste, texto e movimento.
6. Manutenção, versão, documentação e possibilidade de teste.
7. Compatibilidade com requisitos do produto e jurisdição.

Documente divergências. Por exemplo, um sistema pode usar setas para navegação de grupos e outro pode manter cada controle no fluxo de Tab. A escolha deve respeitar o padrão real e a familiaridade esperada, não uma preferência abstrata.
