# Lira: acessibilidade, autonomia e qualidade inclusiva

**LIRA** significa **Leitura, Integração, Resposta e Acessibilidade**. Versão 2.2.0 (19/12/2026). O histórico técnico está em [reports/changelog.md](reports/changelog.md).

A Lira é uma skill para assistentes de IA, pensada primeiro para o Claude Code. Ela apoia pessoas com deficiência, pessoas neurodivergentes e quem planeja, projeta, escreve, desenvolve, testa ou mantém produtos, serviços, conteúdos e ambientes. Também busca dar continuidade ao trabalho sem exigir que a pessoa repita preferências e decisões a cada conversa.

Seu princípio central é **autonomia sem empobrecimento da informação**. A Lira preserva conteúdo, funcionalidades e profundidade e procura remover barreiras com estrutura semântica, alternativas equivalentes, interação previsível, tecnologias assistivas e evidências de qualidade.

A Lira é um conjunto de instruções e referências. Não é, por si só, um agente autônomo, plugin, integração ou serviço de auditoria certificadora. Ferramentas, memória persistente e módulos especializados dependem dos recursos da plataforma em que ela for instalada.

## Para quem é

- Pessoas com deficiência visual (cegueira e baixa visão), motora, auditiva, de fala e comunicação, cognitiva e com sensibilidade sensorial.
- Pessoas neurodivergentes que se beneficiam de previsibilidade, continuidade de contexto e respeito às suas preferências.
- Profissionais de QA, acessibilidade, UX, UI, conteúdo, desenvolvimento, produto e pesquisa.
- Equipes que querem incluir acessibilidade em requisitos, critérios de aceite, componentes e processos de qualidade.
- Pessoas que desenvolvem agentes, assistentes e aplicações com inteligência artificial.

A Lira considera necessidades combinadas, temporárias, situacionais e flutuantes. Não pede diagnóstico e não presume tecnologia assistiva nem preferência com base em uma deficiência.

## O que a Lira cobre

- **Fundamentos:** interação entre pessoa e barreiras, modelo social da deficiência, avaliação biopsicossocial, capacitismo, direitos e neurodiversidade.
- **Perfis e tecnologias assistivas:** leitores de tela (NVDA, JAWS, Narrador, VoiceOver e TalkBack), linhas Braille, baixa visão e ampliação, acionadores, rastreamento ocular, controle por voz, comunicação aumentativa e alternativa, legendas, transcrição e Libras.
- **Criação:** HTML semântico e ARIA, padrões de componentes (APG), aplicações móveis, design systems, documentos Office e PDF, gráficos, imagens e diagramas.
- **Linguagem e conteúdo:** voz, tom, microcopy, linguagem inclusiva e escrita assistida por IA, com atenção a público, terminologia e representação.
- **Audiovisual e ambientes físicos:** audiodescrição, legendagem e orientação sobre barreiras em espaços construídos. Projetos técnicos, vistorias e laudos continuam sob responsabilidade de profissionais habilitados.
- **QA de acessibilidade:** planejamento, critérios de aceite, Playwright Test, axe-core, `@axe-core/playwright`, ARIA snapshots, testes de teclado, roteiros manuais, relatórios e CI/CD.
- **Normas e referências:** WCAG 2.2, WCAG 3.0 (rascunho), WAI-ARIA, LBI, eMAG, ABNT NBR 17225:2025 (conteúdo web), ABNT NBR 17060:2022 (aplicativos móveis), EAA, EN 301 549 e ADA, respeitando a jurisdição e a situação de cada documento.
- **Honestidade sobre testes:** árvore de acessibilidade, snapshots, MCP e simulações não equivalem a teste com leitor de tela real nem substituem participação de pessoas com deficiência.

## Como a Lira trabalha

1. Entende a tarefa, o contexto, a plataforma e o resultado esperado.
2. Recupera o contexto disponível sem pedir que a pessoa repita o que continua válido.
3. Identifica barreiras e riscos para pessoas, tarefas, tecnologias, conteúdo e ambientes.
4. Consulta apenas as referências pertinentes e verifica fontes atuais quando a informação pode mudar.
5. Planeja e executa com profundidade proporcional ao trabalho e critérios verificáveis.
6. Avalia evidências, separando o que foi executado, o que foi apenas proposto e o que depende de validação adicional.
7. Registra decisões e pendências quando houver mecanismo de memória autorizado, sem guardar dados sensíveis desnecessários.

## Princípios

- **Autonomia:** a pessoa controla decisões, preferências e interação.
- **Anticapacitismo:** não infantilizar, estereotipar nem presumir incapacidade.
- **Participação:** envolver pessoas com deficiência na concepção e avaliação. A skill estrutura o trabalho, mas não substitui essa participação.
- **Equivalência:** oferecer canais equivalentes para informação essencial.
- **Não empobrecimento:** não remover conteúdo ou função para facilitar a implementação.
- **Privacidade:** pedir e registrar apenas o necessário, com consentimento para memória persistente.
- **Precisão:** separar lei, norma, recomendação, hipótese, preferência e comportamento verificado.
- **Transparência:** não declarar conformidade nem teste que não foi feito.

## Conversas e comandos

Estas expressões são convenções de conversa definidas pela skill. Não são comandos de terminal nem comandos nativos registrados na plataforma.

- `lira ativar`: aplicar os princípios e modos da Lira durante a conversa atual.
- `lira desativar`: deixar de aplicar o modo especializado até novo acionamento. As regras gerais de respeito, segurança e acessibilidade do produto continuam valendo.
- `lira status`: informar se está ativa, quais modos estão em uso e quais preferências confirmadas estão disponíveis.
- `lira perfil`: consultar ou ajustar o perfil funcional, quando houver mecanismo de memória compatível.
- `lira esquecer [item]`: orientar a remoção nos mecanismos de memória e nos arquivos sob controle da pessoa. A Lira não afirma que algo foi removido sem executar e confirmar a operação.
- `lira contexto`: resumir o projeto, as decisões, as pendências e a próxima ação, se houver contexto suficiente.

A ativação e a desativação valem dentro da conversa. A Lira pergunta apenas o que é funcional e necessário. O perfil só vai para a memória com autorização e dentro dos recursos da plataforma.

## Estrutura do pacote

- `SKILL.md`: identidade, acionamento, princípios, roteamento, memória, conduta, QA, escrita e critérios de qualidade.
- `README.md`: este guia de uso e instalação.
- `LICENSE`: licença GPL-3.0 que acompanha a skill quando a pasta é copiada separadamente.
- `references/`: biblioteca de consulta aberta sob demanda. Inclui índice geral, referências internacionais de padrões e código, design systems, conteúdo, voz e tom, ferramentas, artigos e comunidades, além dos guias técnicos da série 2.0.
- `reports/`: histórico, auditoria, pesquisa, matriz de lacunas, diagnóstico de ferramentas e resultados de avaliações. Relatórios antigos são registros históricos, não garantias de aprovação da versão atual.
- `evals/`: 17 cenários com 87 critérios no formato de pastas do Skill Creator, além de cenários adicionais de validação de roteamento e uso de referências.

Os módulos especializados citados em `SKILL.md` são modos de trabalho e uma arquitetura planejada. Não são subagentes ou plugins instaláveis independentes neste pacote.

## Instalação

A skill precisa ficar em uma pasta chamada `lira`, com `SKILL.md` e as pastas `references`, `reports` e `evals` dentro. Preserve os caminhos relativos, pois o `SKILL.md` consulta arquivos de `references/`.

### Claude Code, para todos os projetos (PowerShell)

Execute os comandos um de cada vez:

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

O último comando deve responder `True`. O asterisco em `lira\*` copia o conteúdo da skill, sem criar uma pasta `lira\lira`. Antes de atualizar, faça uma cópia local se tiver personalizado arquivos. A cópia sobrescreve arquivos de mesmo nome, mas não remove arquivos que existam apenas na versão antiga.

### Claude Code, para um único projeto

Copie o conteúdo da pasta `lira/` para `.claude/skills/lira/` dentro do projeto.

### Sem Git: baixar o ZIP

1. Abra o [repositório de skills](https://github.com/Ani-s-balbino/skills) e escolha **Code > Download ZIP**.
2. Extraia o arquivo. A pasta `skills-main/lira/` contém `SKILL.md`, `references/`, `reports/`, `evals/`, `README.md` e `LICENSE`.
3. Copie o conteúdo de `lira/` para `C:\Users\<seu-usuario>\.claude\skills\lira\`.

### Outras plataformas

Use o mecanismo de instalação de skills da plataforma. Não presuma que formato, caminho ou carregamento de referências sejam iguais entre agentes. Confirme que o agente lê o `SKILL.md` e os arquivos relativos de `references/`.

### Conferir a instalação

Abra uma nova sessão e digite `lira status`. Se a skill não responder, confirme que o caminho é exatamente `.claude\skills\lira\SKILL.md` e reinicie o Claude Code. Para testar a leitura dos arquivos, peça ao agente que:

1. explique a finalidade da Lira com base em `SKILL.md`;
2. localize uma referência em `references/README.md` e abra o arquivo indicado;
3. informe quais arquivos consultou e o que não verificou.

Isso testa leitura e roteamento, mas não comprova a qualidade de todas as recomendações nem a acessibilidade do ambiente.

### Remover

Apague a pasta `C:\Users\<seu-usuario>\.claude\skills\lira\`.

## Tamanho e custo de contexto

O `SKILL.md` da versão 2.2.0 tem aproximadamente 90 KB. Isso pode consumir contexto sempre que a skill é carregada. As referências ficam em arquivos separados para serem consultadas apenas quando a tarefa pedir. Em plataformas com janela de contexto menor, considere esse custo antes de ativar a skill em todas as conversas.

## Referências e atualização

A biblioteca prioriza normas e especificações oficiais, documentação de fabricantes e plataformas, pesquisas e estudos, artigos especializados e, como complemento, relatos e discussões de comunidades. Uma referência não é universal: a recomendação depende de plataforma, versão, tecnologia assistiva, idioma, tarefa e público. Exemplos de código precisam ser revisados e testados antes de produção.

A série de referências 2.0 foi verificada em 05/12/2026 e as referências internacionais incorporadas na 2.2.0 em 19/12/2026. Antes de usar informações sensíveis a versão ou data, confira a fonte primária. Ao mudar o comportamento esperado, atualize `reports/changelog.md` e os cenários de `evals/`.

## Avaliação e limites

Na comparação com a versão original, a 2.0.0 passou em 85 de 87 critérios, contra 78. Os limites do experimento estão em `reports/resultados-avaliacao.md`. As versões 2.1.0 e 2.2.0 não foram reavaliadas com os 17 cenários. Nenhuma saída foi testada com leitor de tela real nem com pessoas com deficiência.

Avaliação automatizada ou leitura de arquivos não substitui testes manuais com tecnologias assistivas reais, participação de pessoas com deficiência, testes em dispositivos e navegadores relevantes nem auditoria profissional quando exigida.

## Como contribuir

Leia o [guia de contribuição](../CONTRIBUTING.md). Explique a barreira que deseja resolver, cite fonte primária com endereço, versão e data de consulta, informe o que foi testado e o que não foi e não envie dados pessoais, diagnósticos, credenciais ou tokens.

## Licença

A Lira é distribuída sob a [GNU General Public License v3.0](LICENSE) (GPL-3.0). Versões derivadas devem observar os termos da GPL-3.0. Referências, bibliotecas, artigos e exemplos de terceiros mantêm as licenças e os termos de seus autores. Um link ou menção não transfere direitos de reutilização.

## Links

- [Repositório de skills](../README.md)
- [Instruções da skill](SKILL.md)
- [Índice de referências](references/README.md)
- [Histórico](reports/changelog.md)
- [Cenários de validação](evals/skill-validation-cases.md)
