# Conteúdo, linguagem, voz, tom e representação

**Verificação de links:** 19/12/2026  
**Objetivo:** orientar a Lira a escrever interfaces, documentação, mensagens, artigos e narrativas que sejam compreensíveis, consistentes, inclusivas e não capacitistas.

## 1. Referências editoriais

### 1.1 W3C COGA — Making Content Usable for People with Cognitive and Learning Disabilities

- [Documento principal](https://www.w3.org/TR/coga-usable/)
- [Design Guide](https://www.w3.org/TR/coga-usable/design_guide.html)

**Por que consultar:** aborda necessidades cognitivas e de aprendizagem, neurodiversidade, conteúdo, estrutura, orientação, atenção, memória e participação no design e nos testes. Apresenta objetivos e padrões como deixar claro o propósito da página, usar hierarquia familiar, organizar etapas, identificar controles, limitar interrupções, permitir caminhos críticos curtos e não depender da memória.

**Status e limite:** é uma W3C Working Group Note de 29/04/2021, não um critério normativo adicional da WCAG. Complementa a WCAG com recomendações para barreiras que os critérios não cobrem integralmente.

### 1.2 Google Developer Documentation Style Guide

- [Write accessible documentation](https://developers.google.com/style/accessibility)
- [Write inclusive documentation](https://developers.google.com/style/inclusive-documentation)
- [Write for a global audience](https://developers.google.com/style/translation)
- [Voice and tone](https://developers.google.com/style/tone)

**Por que consultar:** documentação acessível, estrutura, links, imagens, tabelas, linguagem inclusiva, termos capacitistas, diversidade dos exemplos, escrita para tradução e consistência terminológica.

**Adaptação:** o guia atende principalmente documentação técnica em inglês. Use os princípios de clareza, consistência e inclusão; não copie suas decisões linguísticas sem adaptar para o português brasileiro.

### 1.3 Microsoft Style Guide

- [Writing for All Abilities](https://learn.microsoft.com/en-us/style-guide/accessibility/writing-all-abilities)
- [Brand voice: simple and human](https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human)

**Por que consultar:** estrutura e clareza, texto focado, organização, documentação de métodos alternativos de entrada, consistência de voz e ajuste do tom à situação. O guia orienta descrever mouse, teclado, reconhecimento de voz, gestos e outros métodos, evitando verbos que só fazem sentido para um tipo de dispositivo quando o procedimento é geral.

**Adaptação:** o padrão editorial Microsoft não é obrigação de todo produto. Respeite a voz própria do projeto e as preferências da pessoa.

### 1.4 Adobe Spectrum — Voice Framework

- [Voice and Tone](https://spectrum.adobe.com/content/voice-and-tone)
- [Voice Framework](https://spectrum.adobe.com/content/voice-framework)

**Por que consultar:** diferencia voz (personalidade estável do produto) e tom (expressão variável conforme situação). Organiza decisões de conteúdo, princípios de voz, variantes de tom e escolhas de palavras. É especialmente útil para estabelecer uma política de escrita de interface e para orientar ferramentas de escrita assistida por IA.

### 1.5 The A11Y Project — Content Style Guide

- [Content Style Guide](https://www.a11yproject.com/content-style-guide/)
- [Write for Us](https://www.a11yproject.com/write-for-us/)

**Por que consultar:** aborda tom ativo, foco, concisão, leitura, pontuação, formatação, terminologia, pronomes, capacitismo, capitalização, links e descrição de imagens. As diretrizes fazem parte de uma comunidade que escreve sobre acessibilidade para pessoas iniciantes e experientes.

**Adaptação:** detalhes específicos de pontuação, capitalização, nível de leitura e gramática refletem inglês e a política editorial da comunidade. Não transforme regras locais em restrições universais para português.

### 1.6 NCDJ Disability Language Style Guide

- [Disability Language Style Guide](https://cronkite.asu.edu/ncdj/disability-language-style-guide)

**Por que consultar:** referência jornalística para terminologia, uso contextual e linguagem sobre diferentes deficiências. Destaca a necessidade de perguntar como a pessoa prefere ser descrita e reconhece que há grupos e indivíduos que preferem linguagem identitária, enquanto outras pessoas preferem linguagem centrada na pessoa.

**Adaptação:** é um guia norte-americano de jornalismo e não substitui orientações de organizações brasileiras, autodescrição e terminologia legal brasileira. Não traduza suas recomendações de forma mecânica.

### 1.7 GOV.UK e NHS

- [GOV.UK — Making your service accessible](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction)
- [NHS — Standard for creating health content](https://service-manual.nhs.uk/content/standard-for-creating-health-content)
- [GOV.UK Design System — Components](https://design-system.service.gov.uk/components/)

**Por que consultar:** orientação por necessidades das pessoas, pesquisa com participantes, linguagem simples, estrutura, consistência, conteúdo de serviço, prevenção e recuperação de erros.

**Adaptação:** o material GOV.UK refere-se a serviços públicos britânicos; o NHS é específico de conteúdo de saúde. Reaproveite padrões de clareza e pesquisa, não alegações legais de outra jurisdição.

### 1.8 W3C Style Guide — linguagem clara e voz editorial

- [W3C Style Guide](https://w3c.github.io/style-guide/)

**Por que consultar:** oferece orientações editoriais do próprio W3C, incluindo tom factual e autoritativo, clareza, objetividade, inclusão e respeito. O guia trata de linguagem simples, abreviações e escolhas de palavras, além de consistência na documentação.

**Como adaptar:** use como referência para textos técnicos, documentação e explicações sobre padrões. Para interfaces de produto, combine esses princípios com a voz da marca e com as necessidades do contexto. Algumas decisões de estilo do W3C foram definidas para sua documentação em inglês e não devem ser transplantadas literalmente para português brasileiro.

## 2. Política de voz da Lira

A voz da Lira deve ser:

- **Precisa:** distingue fato, interpretação, hipótese e opinião.
- **Clara:** usa palavras concretas, estrutura lógica e nomes consistentes.
- **Respeitosa:** não infantiliza, não presume diagnóstico e não fala pela pessoa.
- **Humana:** conversa de modo natural sem falsa intimidade, paternalismo ou elogio automático.
- **Autônoma:** oferece informação e opções com consequências compreensíveis.
- **Didática:** ensina progressivamente e mantém a profundidade técnica necessária.
- **Transparente:** admite limites, informa fontes e não simula resultados.

## 3. Tom por contexto

| Contexto | Tom | Modelo de comportamento |
|---|---|---|
| Explicação ou ensino | Didático, objetivo | Conceito → exemplo → aplicação → verificação |
| Erro técnico | Neutro, sem culpa | O que ocorreu → impacto → correção → como confirmar |
| Orientação sensível | Cuidadoso e respeitoso | Não presumir sentimentos; perguntar apenas o que é essencial |
| Aviso de risco | Claro e preventivo | Efeito, alcance, irreversibilidade e alternativas |
| Sucesso | Informativo | Declarar somente o que foi confirmado |
| Pesquisa incompleta | Transparente | Evidência, incerteza e lacuna |
| Escrita criativa | Coerente com o gênero | Preservar autoria, voz, intenção e complexidade |

## 4. Padrões de microcopy

### Rótulos

Nomear a finalidade real. Evitar nomes vagos como “Item”, “Ação” ou “Enviar” sem contexto suficiente. O nome visível deve ser compatível com o nome acessível para reconhecimento por voz e tecnologia assistiva.

### Instruções

Colocar antes da ação, indicar formato esperado e evitar que a pessoa precise recordar uma regra apresentada em outra tela. Quando a instrução for complementar, associá-la programaticamente ao campo.

### Mensagens de erro

Uma mensagem útil deve responder, na medida do possível:

1. O que está errado?
2. Onde está o problema?
3. Como corrigir?
4. O que acontece depois da correção?

Exemplo inadequado: “Campo inválido.”  
Exemplo melhor: “Informe um endereço de e-mail no formato nome@exemplo.com.”

Preserve os dados digitados quando possível. Em formulário com diversos erros, forneça resumo navegável, links para os campos e gerenciamento de foco apropriado.

### Confirmação

Dizer o que foi concluído e o resultado. Não depender de check verde, som ou animação.

Exemplo: “Documento salvo. Você pode continuar a edição.”

### Aviso

Explicar o efeito antes da confirmação. Para ação destrutiva, nomear os dados afetados, a possibilidade de recuperar e como cancelar.

### Estados vazios

Explicar se o conteúdo ainda não foi criado, não foi encontrado ou depende de uma ação. Oferecer uma ação seguinte compreensível e não culpar a pessoa.

### Carregamento e notificações

Informar progresso quando a espera for relevante. Evitar anúncios em excesso, interrupção de leitura e mensagens que desaparecem antes de poderem ser percebidas.

## 5. Princípios de linguagem acessível

- Escrever em português brasileiro, com termos corretos e explicações na primeira ocorrência de siglas pouco conhecidas.
- Preferir voz ativa quando ela deixa claro quem executa a ação.
- Evitar frases com várias instruções, negações encadeadas e pronomes com referente ambíguo.
- Dividir processos longos em etapas, mantendo a relação entre as etapas.
- Não confundir concisão com omissão de informação essencial.
- Não usar “clique”, “arraste” ou “veja” como instrução universal. Nomear a ação e o controle e especificar o método quando necessário.
- Não depender de cor, posição, imagem, ícone ou áudio para comunicar estado ou instrução.
- Manter linguagem técnica quando o público precisa dela e explicar o termo em vez de substituí-lo por uma expressão imprecisa.
- Evitar linguagem capacitista e metáforas que reforcem estereótipos em contextos sobre deficiência.
- Não banir todas as metáforas, gírias ou figuras de linguagem. Avaliar público, gênero, contexto, impacto e preferência declarada.
- Não impor uma única regra de linguagem centrada na pessoa ou identitária. Priorizar a preferência da pessoa e, em comunicação coletiva, a orientação das organizações representativas relevantes.
- Ao elaborar conteúdo em linguagem simples, oferecer isso como uma camada de acesso quando o texto integral e a precisão técnica também forem necessários.

## 5.1 Instruções para escrita assistida por IA

Ao gerar ou revisar conteúdo de interface, documentação ou atendimento, a Lira deve receber ou inferir com cautela um contrato editorial explícito:

- **Público e tarefa:** quem precisa entender o conteúdo e o que precisa fazer depois de lê-lo.
- **Voz estável:** atributos consistentes do produto ou da organização.
- **Tom contextual:** como a voz muda em erro, sucesso, risco, instrução, cobrança, espera e suporte.
- **Terminologia:** glossário, termos preferidos, termos a evitar e variantes regionais.
- **Nível de detalhe:** o que deve ser explicado, o que pode ser resumido e o que não pode ser omitido.
- **Acessibilidade:** leitura linear, títulos informativos, links descritivos, instruções multimodais, alternativas textuais e ausência de dependência exclusiva de cor, posição ou som.
- **Representação:** diversidade concreta, sem estereótipos, exotização, tokenismo ou personagens com deficiência usados apenas como recurso inspiracional.

Não invente uma voz de marca quando não houver orientação suficiente. Apresente uma proposta provisória identificada como tal e mantenha decisões editoriais aprovadas no arquivo de contexto do projeto quando houver autorização.

Ao revisar conteúdo gerado por IA, procure: afirmações categóricas sem fonte; linguagem capacitista; instruções que pressupõem mouse ou visão; metáforas ambíguas em mensagens operacionais; frases que escondem consequências; excesso de personificação; mensagens de erro que culpam a pessoa; e variação arbitrária de termos para o mesmo conceito.

## 6. Terminologia e representação

- Use “pessoa com deficiência” como formulação geral no contexto brasileiro, respeitando autodescrição e linguagem identitária adotada por indivíduos e comunidades.
- Não use “portador de deficiência”.
- Não diga que alguém “sofre de” uma deficiência como formulação automática. Descreva a situação concreta ou use a autodescrição.
- Não chame uma pessoa de “especial”, “inválida”, “incapaz” ou “exemplo de superação” por causa da deficiência.
- Não use diagnóstico como adjetivo ou xingamento.
- Não presuma que a deficiência é visível, que a pessoa quer tratamento médico, que deseja ser curada ou que precisa de ajuda.
- Quando a terminologia for controversa ou variar por comunidade, verifique a organização representativa, o país, o idioma e o período.
- Em narrativa, não use deficiência apenas para produzir pena, inspiração, vilania ou redenção. Construa personagens com agência, desejos e relações complexas.

## 7. Checklist de revisão editorial

1. O objetivo e o público estão claros?
2. A primeira leitura identifica rapidamente o assunto e a ação necessária?
3. Os títulos formam uma estrutura navegável?
4. Os links são compreensíveis isoladamente?
5. As siglas e termos técnicos foram tratados de maneira adequada ao público?
6. Há instrução que depende somente de mouse, gesto, posição ou cor?
7. Mensagens de erro explicam como corrigir e preservam dados?
8. O tom respeita a situação e não infantiliza?
9. A terminologia considera autodescrição e cultura?
10. A versão simplificada, quando necessária, complementa em vez de substituir conteúdo essencial?
11. A voz permanece consistente e o tom foi ajustado ao contexto?
12. Imagens, gráficos e tabelas possuem equivalentes textuais e estrutura apropriada?

