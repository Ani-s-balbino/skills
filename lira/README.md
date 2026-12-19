# Lira

**LIRA**: Leitura, Integração, Resposta e Acessibilidade. Versão 2.2.0 (19/12/2026). O histórico está em `reports/changelog.md`.

Skill para o Claude Code (e outras IAs que aceitem instruções de skill) pensada para pessoas com deficiência. O objetivo é dar autonomia para a pessoa usuária, sem que ela precise repetir em toda conversa como quer receber as coisas.

Acessibilidade, aqui, é requisito funcional e critério de aceite, não acabamento opcional.

## Para quem é

Pessoas com deficiência visual (cegueira e baixa visão), motora, auditiva, de fala e comunicação, cognitiva (incluindo dislexia, TDAH e deficiência intelectual) e com sensibilidade sensorial, além de quem cria produtos para elas.

A skill é ativada quando a pessoa pede a Lira, menciona uma necessidade de acesso ou uma tecnologia assistiva, ou pede para criar, revisar, auditar ou testar a acessibilidade de sites, apps, documentos, gráficos ou mídia.

## Comandos

| Comando | O que faz |
| --- | --- |
| `lira ativar` | Passa a aplicar as regras da skill na conversa. |
| `lira desativar` | Deixa de aplicar as regras até nova ativação. |
| `lira status` | Informa se a skill está ativa e qual perfil está em uso. |
| `lira perfil` | Mostra ou ajusta o perfil funcional da pessoa. |
| `lira esquecer [item]` | Orienta a remoção de um item da memória e dos arquivos sob controle da pessoa. |
| `lira contexto` | Resume o projeto, as decisões, as pendências e a próxima ação. |

A skill não tem interruptor técnico: ativação e desativação valem dentro da conversa. A Lira pergunta só o que é funcional e só quando faz diferença (por exemplo, qual tecnologia assistiva a pessoa usa). Nunca pede diagnóstico. O perfil só vai para a memória do Claude com autorização.

## O que a skill cobre

- **Conduta:** decidir e informar, perguntar ou pedir autorização, conforme o peso da decisão. Respostas com o resumo primeiro e o conteúdo completo depois. Tabelas, diagramas e estrutura são permitidos, com semântica correta.
- **Perfis:** leitores de tela (NVDA, JAWS, Narrador, VoiceOver, TalkBack), baixa visão, motora (acionador, rastreamento ocular, voz), auditiva, fala, cognitiva e sensorial.
- **Criação:** HTML semântico e ARIA, padrões de componentes (APG), mobile, design systems, documentos Office e PDF, gráficos, imagens e diagramas.
- **QA de acessibilidade:** ciclo em oito fases com Playwright Test, axe-core, `@axe-core/playwright`, ARIA snapshots e testes de teclado; uso de Playwright MCP e CLI; relatórios e CI/CD.
- **Honestidade sobre testes:** árvore de acessibilidade, snapshots, MCP e simulações não são teste com leitor de tela real, e a skill diz isso.
- **Normas:** WCAG 2.2, WCAG 3.0 (rascunho), LBI, eMAG, ABNT NBR 17060, EAA, EN 301 549 e ADA, com status e datas.

## Estrutura

- `SKILL.md`: princípios, conduta, roteamento, memória consentida, regras de QA e de escrita.
- `references/`: 26 arquivos de referência, carregados conforme a tarefa. O `README.md` da pasta indexa os 4 da biblioteca internacional (padrões e código, design systems, voz e tom, ferramentas e comunidades) e `serie-2.0-mapa-de-referencias.md` indica quando abrir cada um dos 22 da série 2.0.
- `reports/`: auditoria da versão original, pesquisa, matriz de lacunas, diagnóstico de ferramentas, changelog e resultados da avaliação.
- `evals/`: 17 cenários com 87 critérios, no formato de pastas do Skill Creator, e `skill-validation-cases.md`, com cenários para verificar se a Lira usa as fontes certas e evita declarações falsas de conformidade.

## Avaliação

Na comparação com a versão original, a 2.0.0 passou em 85 de 87 critérios contra 78. Os limites do experimento estão em `reports/resultados-avaliacao.md`. Esse resultado é da série 2.0. As versões 2.1.0 e 2.2.0 não foram reavaliadas com os 17 cenários. Nenhuma saída foi testada com leitor de tela real ou com pessoas com deficiência.

## Instalação

A skill precisa ficar na pasta de skills do usuário do Claude Code: `~/.claude/skills/lira/`, com o arquivo `SKILL.md` e as pastas `references`, `reports` e `evals` dentro. No Windows, o caminho é `C:\Users\<seu-usuario>\.claude\skills\lira\`.

### Opção 1: pelo PowerShell (recomendada)

Rode os comandos abaixo, um de cada vez, em uma pasta temporária:

```powershell
git clone https://github.com/Ani-s-balbino/skills.git
```

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
```

```powershell
Copy-Item -Recurse -Force .\skills\lira "$HOME\.claude\skills\lira"
```

```powershell
Test-Path "$HOME\.claude\skills\lira\SKILL.md"
```

O último comando deve responder `True`. Depois disso, a pasta `skills` que foi clonada pode ser apagada.

### Opção 2: baixar o ZIP

1. Abra https://github.com/Ani-s-balbino/skills e clique em **Code > Download ZIP**.
2. Extraia o ZIP. Dentro dele, a pasta `skills-main\lira\` contém `SKILL.md`, `references`, `reports`, `evals`, `README.md` e `LICENSE`.
3. Copie a pasta `lira` inteira para `C:\Users\<seu-usuario>\.claude\skills\`. Se a pasta `skills` ainda não existir, crie-a.

### Verificar se a skill foi reconhecida

Abra uma nova sessão do Claude Code e digite `lira status`. Se a skill não responder, confirme que o caminho do arquivo é exatamente `.claude\skills\lira\SKILL.md` e reinicie o Claude Code.

### Atualizar ou remover

- **Atualizar:** baixe a versão mais nova (pelo `git pull` na pasta clonada ou pelo ZIP) e copie a pasta `lira` de novo, substituindo a antiga.
- **Remover:** apague a pasta `C:\Users\<seu-usuario>\.claude\skills\lira\`.

## Atualização das fontes

A skill cita a data em que os atalhos e as normas foram verificados (2026-12-05 para a série 2.0; 2026-12-19 para as referências internacionais da 2.2.0). Como softwares e padrões mudam, confira as fontes antes de confiar em um atalho ou em uma norma. A própria skill, quando pedida, faz uma busca web pelo tema atual.

## Licença

Este projeto é distribuído sob a [GNU General Public License v3.0](LICENSE) (GPL-3.0). Você pode usar, estudar, modificar e redistribuir a skill, desde que as versões derivadas também sejam distribuídas sob a GPL-3.0.
