# Lira: acessibilidade, autonomia e qualidade inclusiva

A Lira Acessibilidade agora tem um [repositório próprio](https://github.com/Ani-s-balbino/lira-acessibilidade). Para uma nova instalação, consulte o [manual atualizado](https://github.com/Ani-s-balbino/lira-acessibilidade/tree/main/lira) ou [baixe os pacotes da versão mais recente](https://github.com/Ani-s-balbino/lira-acessibilidade/releases/latest). Esta coleção preserva a versão 3.0.0 e os endereços anteriores para instalações existentes.

**LIRA** significa **Leitura, Integração, Resposta e Acessibilidade**. Versão 3.0.0 (29/12/2026). O histórico técnico está em [reports/changelog.md](reports/changelog.md).

A Lira pode ser instalada como plugin no Codex e no Claude Code ou como skill independente. Ela apoia pessoas com deficiência, pessoas neurodivergentes e quem planeja, projeta, escreve, desenvolve, testa ou mantém produtos, serviços, conteúdos e ambientes. Também busca dar continuidade ao trabalho sem exigir que a pessoa repita preferências e decisões a cada conversa.

Seu princípio central é **autonomia sem empobrecimento da informação**. A Lira preserva conteúdo, funcionalidades e profundidade e procura remover barreiras com estrutura semântica, alternativas equivalentes, interação previsível, tecnologias assistivas e evidências de qualidade.

Para começar, experimente pedir “Lira, avalie se eu consigo corrigir um e-mail inválido usando o teclado. Mostre o que foi verificado e o que preciso conferir com um leitor de tela”.

[Ir à instalação](#instalação) · [Baixar o guia HTML com o cadastro fictício](https://github.com/Ani-s-balbino/skills/raw/refs/heads/main/docs/lira-em-conjunto.html)

O guia funciona localmente no navegador. Ele mostra como transformar uma ideia em uma tela que você pode testar e como trabalhar com Impeccable, Spec Kit, Superpowers, Playwright Test, Skill Creator e Find Skills. As ferramentas são opcionais.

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
- `evals/`: 22 cenários com 112 critérios no formato de pastas do Skill Creator, além de cenários adicionais de validação de roteamento e uso de referências.

- `modules/` reúne 12 módulos temáticos. Os números das seções originais foram preservados para facilitar a consulta.

## Instalação

Escolha uma forma de instalação por ambiente. Se já usa a skill avulsa, guarde suas personalizações e mova a cópia anterior para fora das pastas de descoberta antes de ativar o plugin. Isso evita duas versões respondendo ao mesmo pedido.

Os comandos abaixo são para o terminal. Use Git e uma versão do cliente que inclua o comando `plugin`. Para as ferramentas MCP locais, tenha Node.js 22 ou posterior no PATH. Revise o pacote e as permissões antes de habilitar o servidor. A skill independente pode ser usada sem Node.js.

### Plugin no Codex

Adicione o catálogo mantido neste repositório.

```powershell
codex plugin marketplace add Ani-s-balbino/skills
```

Instale a Lira.

```powershell
codex plugin add lira@ani-skills
```

Confira se a lista informa `installed, enabled` na entrada `lira@ani-skills`. Abra uma nova conversa.

```powershell
codex plugin list
```

Para buscar alterações do catálogo, execute o comando seguinte. Confira a versão instalada em seguida. Se o cliente mantiver a versão anterior, use a opção de atualização disponível no cliente ou reinstale o plugin após preservar suas personalizações.

```powershell
codex plugin marketplace upgrade ani-skills
```

Para remover apenas o plugin, execute este comando.

```powershell
codex plugin remove lira@ani-skills
```

### Plugin no Claude Code

Adicione o catálogo e aguarde a confirmação de cada etapa.

```powershell
claude plugin marketplace add Ani-s-balbino/skills
```

```powershell
claude plugin install lira@ani-skills
```

Confira a versão e o estado habilitado na lista. Reinicie a sessão. A skill principal também pode ser chamada por `/lira:lira` em clientes que expõem esse comando.

```powershell
claude plugin list
```

Para atualizar, consulte o catálogo e depois atualize o plugin.

```powershell
claude plugin marketplace update ani-skills
```

```powershell
claude plugin update lira@ani-skills
```

Para remover o plugin, use o comando a seguir.

```powershell
claude plugin uninstall lira@ani-skills
```

### O que vem com o plugin

Peça a tarefa com suas palavras. A seleção automática depende do cliente e das configurações da sessão.

- `lira` identifica o objetivo e consulta os módulos relevantes.
- `lira-auditoria` organiza barreiras por tarefa, impacto e evidência.
- `lira-qa` prepara testes e identifica lacunas de reprodução.
- `lira-relatorio` organiza os resultados em HTML navegável.
- `lira-conteudo` revisa linguagem, documentos e alternativas para mídia.

No Claude Code, os perfis `lira-inspecao` e `lira-reteste` trabalham em leitura. São úteis quando você quer uma segunda avaliação sem apresentar a conclusão da primeira. Nos clientes que não carregam esses perfis, a revisão pode ser sequencial. Uma revisão da mesma conversa não tem a mesma independência.

Para experimentar o MCP, peça “Use lira_revisar_qa para encontrar lacunas neste caso. Depois gere o HTML com lira_relatorio_html”. Use o [exemplo de dados e as instruções do servidor local](https://github.com/Ani-s-balbino/skills/tree/main/plugins/lira). Confira o histórico de ferramentas para saber se houve execução. As ferramentas revisam dados fornecidos. Elas não controlam o navegador. Permissões, delegação e memória dependem da plataforma.

### Outros agentes

Para clientes compatíveis com [Agent Plugins 1.0](https://agent-plugins.org/specification), a raiz do pacote é `plugins/lira/`, com `plugin.json`, `mcp.json` e `skills/`. Importe essa pasta pelo procedimento do cliente. Se houver suporte apenas a [Agent Skills](https://agentskills.io/specification), use a instalação independente abaixo. Os formatos de catálogo e de subagentes variam. Consulte as referências do [Codex](https://developers.openai.com/codex/plugins/build) e do [Claude Code](https://code.claude.com/docs/en/plugins-reference).


### Skill independente no Codex ou Claude Code

Com Git e PowerShell, escolha um diretório livre para baixar o projeto. Se já tiver uma cópia, confira a versão e preserve personalizações antes de atualizar.

```powershell
git clone https://github.com/Ani-s-balbino/skills.git
```

Para Codex, defina o destino pessoal.

```powershell
$destino = Join-Path $HOME '.agents/skills/lira'
```

Para Claude Code, use este destino em vez do anterior.

```powershell
$destino = Join-Path $HOME '.claude/skills/lira'
```

Confira se a Lira já existe, inclusive em `~/.codex/skills/lira`. Para uma instalação nova, copie a pasta completa.

```powershell
if (Test-Path $destino) { throw 'Já existe uma Lira nesse destino.' }
New-Item -ItemType Directory -Force (Split-Path $destino) | Out-Null
Copy-Item -LiteralPath ./skills/lira -Destination $destino -Recurse
```

Sem Git, [baixe o arquivo ZIP](https://github.com/Ani-s-balbino/skills/archive/refs/heads/main.zip), extraia e copie a pasta interna `lira` para o destino escolhido. Em outros agentes com suporte a Agent Skills, preserve a estrutura de pastas e siga o procedimento do agente.

### Como verificar

Em uma conversa nova, peça “Lira, consulte o módulo de QA e indique como testar o foco ao fechar uma janela de diálogo”. Confira se a resposta identifica o arquivo `modules/qa.md`, descreve a verificação de foco e distingue um roteiro de um teste executado. Para desativar uma instalação manual, mova a pasta da skill para fora do diretório de descoberta e abra outra conversa.

## Referências e atualização

A biblioteca prioriza normas e especificações oficiais, documentação de fabricantes e plataformas, pesquisas e estudos, artigos especializados e, como complemento, relatos e discussões de comunidades. Uma referência não é universal: a recomendação depende de plataforma, versão, tecnologia assistiva, idioma, tarefa e público. Exemplos de código precisam ser revisados e testados antes de produção.

A série de referências 2.0 foi verificada em 05/12/2026 e as referências internacionais incorporadas na 2.2.0 em 19/12/2026. Antes de usar informações sensíveis a versão ou data, confira a fonte primária. Ao mudar o comportamento esperado, atualize `reports/changelog.md` e os cenários de `evals/`.

## Avaliação e limites

As versões 2.3.0 e 3.0.0 têm verificações de estrutura e roteiros de avaliação separados. Consulte [método, ambiente e resultados](https://github.com/Ani-s-balbino/skills/blob/main/docs/verificacao.md) e os [casos de integração](evals/plugin.md). Ainda falta uma avaliação completa das respostas nos 22 cenários.

Na comparação com a versão original, a 2.0.0 passou em 85 de 87 critérios, contra 78. Os limites do experimento estão em `reports/resultados-avaliacao.md`. As versões 2.1.0 e 2.2.0 não foram reavaliadas com os 17 cenários. Nenhuma saída foi testada com leitor de tela real nem com pessoas com deficiência.

Avaliação automatizada ou leitura de arquivos não substitui testes manuais com tecnologias assistivas reais, participação de pessoas com deficiência, testes em dispositivos e navegadores relevantes nem auditoria profissional quando exigida.

## Como contribuir

Leia o [guia de contribuição](https://github.com/Ani-s-balbino/skills/blob/main/CONTRIBUTING.md). Explique a barreira que deseja resolver, cite fonte primária com endereço, versão e data de consulta, informe o que foi testado e o que não foi e não envie dados pessoais, diagnósticos, credenciais ou tokens.

## Licença

A Lira é distribuída sob a [GNU General Public License v3.0](LICENSE) (GPL-3.0). Versões derivadas devem observar os termos da GPL-3.0. Referências, bibliotecas, artigos e exemplos de terceiros mantêm as licenças e os termos de seus autores. Um link ou menção não transfere direitos de reutilização.

## Links

- [Repositório de skills](https://github.com/Ani-s-balbino/skills)
- [Instruções da skill](SKILL.md)
- [Índice de referências](references/README.md)
- [Histórico](reports/changelog.md)
- [Cenários de validação](evals/skill-validation-cases.md)
