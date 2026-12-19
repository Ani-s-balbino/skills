# Lira: acessibilidade, autonomia e qualidade inclusiva

**LIRA** significa **Leitura, Integração, Resposta e Acessibilidade**. Versão 2.2.0 (19/12/2026). O histórico está em [reports/changelog.md](reports/changelog.md).

A Lira é uma skill para assistentes de IA, pensada primeiro para o Claude Code. Ela apoia pessoas com deficiência, pessoas neurodivergentes e quem planeja, projeta, escreve, desenvolve, testa ou mantém produtos, serviços, conteúdos e ambientes. Também dá autonomia à pessoa usuária: ela não precisa repetir a cada conversa como quer receber as coisas.

O princípio central é **autonomia sem empobrecimento da informação**. A Lira preserva conteúdo, funcionalidades e profundidade e remove barreiras com estrutura semântica, alternativas equivalentes, interação previsível, tecnologias assistivas e evidências de qualidade. Acessibilidade, aqui, é requisito funcional e critério de aceite, não acabamento opcional.

A Lira é um conjunto de instruções e referências. Não é um agente autônomo, um plugin, uma integração nem um serviço de auditoria certificadora. Ferramentas, memória persistente e módulos especializados dependem dos recursos da plataforma onde ela for instalada.

## Para quem é

- Pessoas com deficiência visual (cegueira e baixa visão), motora, auditiva, de fala e comunicação, cognitiva (incluindo dislexia, TDAH e deficiência intelectual) e com sensibilidade sensorial.
- Pessoas neurodivergentes que se beneficiam de previsibilidade, continuidade de contexto e respeito às suas preferências.
- Profissionais de QA, acessibilidade, UX, UI, conteúdo, desenvolvimento, produto e pesquisa.
- Equipes que querem incluir acessibilidade em requisitos, critérios de aceite, componentes e processos de qualidade.
- Quem desenvolve agentes, assistentes e aplicações com inteligência artificial.

A Lira considera necessidades combinadas, temporárias e situacionais. Não pede diagnóstico e não presume tecnologia assistiva nem preferência a partir de uma deficiência.

## O que a Lira cobre

- **Fundamentos:** deficiência como interação entre pessoa e barreiras, modelo social, avaliação biopsicossocial, capacitismo e neurodiversidade.
- **Perfis e tecnologias assistivas:** leitores de tela (NVDA, JAWS, Narrador, VoiceOver, TalkBack), linhas Braille, baixa visão e ampliação, acionadores, rastreamento ocular, controle por voz, comunicação aumentativa e alternativa, legendas, transcrição e Libras.
- **Criação:** HTML semântico e ARIA, padrões de componentes (APG), mobile, design systems, documentos Office e PDF, gráficos, imagens e diagramas.
- **Linguagem e conteúdo:** voz, tom, microcopy, linguagem inclusiva e escrita assistida por IA, com acordo de público, terminologia e representação.
- **Audiovisual e ambientes físicos:** audiodescrição, legendagem e orientação sobre barreiras em espaços construídos. Projetos técnicos, vistorias e laudos continuam sendo de profissionais habilitados.
- **QA de acessibilidade:** ciclo em oito fases com Playwright Test, axe-core, `@axe-core/playwright`, ARIA snapshots e testes de teclado, uso de Playwright MCP e CLI, relatórios e CI/CD.
- **Normas:** WCAG 2.2, WCAG 3.0 (rascunho), LBI, eMAG, ABNT NBR 17060, EAA, EN 301 549 e ADA, com status e datas.
- **Honestidade sobre testes:** árvore de acessibilidade, snapshots, MCP e simulações não são teste com leitor de tela real, e a skill diz isso.

## Como a Lira trabalha

1. Entende a tarefa, o contexto e a plataforma.
2. Recupera o contexto disponível, sem pedir que a pessoa repita o que continua válido.
3. Identifica barreiras e riscos para pessoas, tarefas, tecnologias, conteúdo e ambientes.
4. Consulta apenas as referências pertinentes e confirma fontes atuais quando a informação muda com o tempo.
5. Planeja e executa, com a profundidade proporcional ao tamanho do trabalho e com critérios verificáveis.
6. Avalia evidências: separa o que foi executado, o que foi só proposto e o que depende de validação adicional.
7. Registra decisões e pendências, quando houver mecanismo de memória autorizado, sem guardar dados sensíveis desnecessários.

## Princípios

- **Autonomia:** a pessoa controla decisões, preferências e interação.
- **Anticapacitismo:** não infantilizar, estereotipar nem presumir incapacidade.
- **Participação:** envolver pessoas com deficiência na concepção e na avaliação. A skill estrutura o trabalho, mas não substitui essa participação.
- **Equivalência:** informação essencial disponível por mais de um canal quando necessário.
- **Não empobrecimento:** não remover conteúdo ou função para facilitar a implementação.
- **Privacidade:** pedir e registrar só o necessário, com consentimento para memória persistente.
- **Precisão:** separar lei, norma, recomendação, hipótese, preferência e comportamento verificado.
- **Transparência:** não declarar conformidade nem teste que não foi feito.

## Conversas e comandos

Estas expressões são convenções de conversa definidas pela skill. Não são comandos de terminal nem comandos registrados na plataforma.

- `lira ativar`: aplica os princípios e os modos da Lira durante a conversa.
- `lira desativar`: deixa de aplicar o modo especializado até nova ativação. As regras gerais de respeito, segurança e acessibilidade do produto continuam valendo.
- `lira status`: informa se a skill está ativa, quais modos e quais preferências confirmadas estão em uso.
- `lira perfil`: mostra ou ajusta o perfil funcional, quando houver mecanismo de memória compatível.
- `lira esquecer [item]`: orienta a remoção de um item da memória e dos arquivos sob controle da pessoa. A Lira não afirma que algo foi removido sem executar e confirmar a operação.
- `lira contexto`: resume o projeto, as decisões, as pendências e a próxima ação.

A ativação e a desativação valem dentro da conversa. A Lira pergunta só o que é funcional e só quando faz diferença, por exemplo qual tecnologia assistiva a pessoa usa. O perfil só vai para a memória com autorização.

## Estrutura do pacote

- `SKILL.md`: identidade, acionamento, princípios, roteamento, memória, conduta, QA, escrita e critérios de qualidade.
- `README.md`: este arquivo.
- `LICENSE`: licença GPL-3.0. Fica dentro da pasta para acompanhar a skill quando ela é copiada sozinha para outro lugar.
- `references/`: 28 arquivos de consulta (2 índices, 4 da biblioteca internacional e 22 da série 2.0), abertos conforme a tarefa.
  - `references/README.md` indexa a biblioteca internacional: padrões de componentes e código, design systems e plataformas, voz e tom, e ferramentas, artigos e comunidades.
  - `references/serie-2.0-mapa-de-referencias.md` indica quando abrir cada um dos 22 arquivos práticos da série 2.0, como leitores de tela, baixa visão, HTML e ARIA, e Playwright.
- `reports/`: changelog, auditoria da versão original, pesquisa, matriz de lacunas, diagnóstico de ferramentas e resultados de avaliação. São registros históricos: um relatório antigo não garante que a versão atual passou pelos mesmos testes.
- `evals/`: 17 cenários com 87 critérios, no formato de pastas do Skill Creator, e `skill-validation-cases.md`, com cenários para verificar se a Lira usa as fontes certas e evita declarações falsas de conformidade.

Os módulos especializados que o `SKILL.md` menciona (`lira-qa`, `lira-research`, `lira-writing` e outros) são uma arquitetura planejada. Não fazem parte deste pacote.

## Instalação

A skill precisa ficar em uma pasta chamada `lira`, com o `SKILL.md` e as pastas `references`, `reports` e `evals` dentro. Os caminhos relativos precisam ser preservados, porque o `SKILL.md` abre arquivos de `references/`.

### Claude Code, para todos os projetos (PowerShell)

Rode os comandos abaixo, um de cada vez. Eles servem para instalar e para atualizar.

```powershell
$destino = Join-Path $HOME ".claude\skills\lira"
```

```powershell
$temp = Join-Path $env:TEMP "ani-skills"
```

```powershell
if (Test-Path $temp) { Remove-Item $temp -Recurse -Force }
```

```powershell
git clone --depth 1 https://github.com/Ani-s-balbino/skills.git $temp
```

```powershell
New-Item -ItemType Directory -Force $destino | Out-Null
```

```powershell
Copy-Item -Recurse -Force (Join-Path $temp "lira\*") $destino
```

```powershell
Test-Path (Join-Path $destino "SKILL.md")
```

O último comando deve responder `True`. Use `lira\*` com o asterisco. Sem ele, ao atualizar, o PowerShell cria uma pasta `lira\lira` e mantém o `SKILL.md` antigo.

O comando de cópia sobrescreve os arquivos de mesmo nome e não apaga arquivos que existam só na versão antiga. Se você alterou arquivos da skill, faça uma cópia da pasta `lira` antes de atualizar.

### Claude Code, para um único projeto

Copie o conteúdo da pasta `lira/` para `.claude/skills/lira/` dentro do projeto.

### Sem Git: baixar o ZIP

1. Abra https://github.com/Ani-s-balbino/skills e use **Code**, depois **Download ZIP**.
2. Extraia o ZIP. A pasta `skills-main\lira\` contém `SKILL.md`, `references`, `reports`, `evals`, `README.md` e `LICENSE`.
3. Copie o conteúdo de `skills-main\lira\` para `C:\Users\<seu-usuario>\.claude\skills\lira\`, criando a pasta se ela não existir.

### Outras plataformas

Use o mecanismo de instalação de skills do agente. Não presuma que formato, caminho ou carregamento de referências sejam iguais entre plataformas. Confirme que o agente lê o `SKILL.md` e os arquivos relativos de `references/`.

### Conferir a instalação

Abra uma nova sessão e digite `lira status`. Se a skill não responder, confirme que o caminho é exatamente `.claude\skills\lira\SKILL.md` e reinicie o Claude Code. Para testar a leitura dos arquivos, peça ao agente que:

1. explique a finalidade da Lira com base no `SKILL.md`;
2. localize uma referência em `references/README.md` e abra o arquivo indicado;
3. diga quais arquivos consultou e o que não verificou.

Isso testa leitura e roteamento. Não comprova a qualidade de todas as recomendações nem a acessibilidade do seu ambiente.

### Remover

Apague a pasta `C:\Users\<seu-usuario>\.claude\skills\lira\`.

## Tamanho e custo de contexto

O `SKILL.md` da 2.2.0 tem cerca de 90 KB, o que consome contexto sempre que a skill é carregada. As referências ficam em arquivos separados justamente para serem abertas só quando a tarefa pede. Em plataformas com janela de contexto pequena, considere isso antes de ativar a skill em todas as conversas.

## Referências e atualização

A biblioteca prioriza normas e especificações oficiais, documentação de fabricantes e plataformas, pesquisas e estudos, artigos especializados e, como complemento, relatos e discussões de comunidades. Uma referência não é universal: a recomendação depende de plataforma, versão, tecnologia assistiva, idioma, tarefa e público. Exemplos de código precisam ser revisados e testados antes de ir para produção.

Os links e as normas mudam. A série 2.0 foi verificada em 05/12/2026 e as referências internacionais da 2.2.0 em 19/12/2026. Antes de usar uma informação sensível a versão ou data, confira a fonte primária. Ao mudar o comportamento esperado, atualize `reports/changelog.md` e os cenários de `evals/`.

## Avaliação e limites

Na comparação com a versão original, a 2.0.0 passou em 85 de 87 critérios, contra 78. Os limites do experimento estão em `reports/resultados-avaliacao.md`. As versões 2.1.0 e 2.2.0 não foram reavaliadas com os 17 cenários. Nenhuma saída foi testada com leitor de tela real nem com pessoas com deficiência.

Avaliação automatizada ou por leitura de arquivos não substitui:

- testes manuais com tecnologias assistivas reais;
- avaliação com pessoas com deficiência;
- testes em dispositivos, navegadores e versões relevantes;
- auditoria profissional ou avaliação de conformidade legal, quando exigida.

## Como contribuir

Veja o [guia de contribuição](../CONTRIBUTING.md). Em resumo: explique a barreira que quer resolver, cite fonte primária com endereço, versão e data de consulta, informe o que foi testado e o que não foi, e não envie dados pessoais, diagnósticos, credenciais ou tokens.

## Licença

A Lira é distribuída sob a [GNU General Public License v3.0](LICENSE) (GPL-3.0). Você pode usar, estudar, modificar e redistribuir a skill, desde que as versões derivadas também sejam distribuídas sob a GPL-3.0. Referências, bibliotecas, artigos e exemplos de terceiros mantêm as licenças e os termos de seus autores. Um link ou menção não transfere direitos de reutilização.

## Links

- [Repositório de skills](../README.md)
- [Instruções da skill](SKILL.md)
- [Índice de referências](references/README.md)
- [Histórico](reports/changelog.md)
- [Cenários de validação](evals/skill-validation-cases.md)
