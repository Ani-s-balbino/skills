# Skills de Ani-s-balbino

A Lira Acessibilidade agora tem um [repositório próprio](https://github.com/Ani-s-balbino/lira-acessibilidade). Para uma nova instalação, consulte o [manual atualizado](https://github.com/Ani-s-balbino/lira-acessibilidade/tree/main/lira) ou [baixe os pacotes da versão mais recente](https://github.com/Ani-s-balbino/lira-acessibilidade/releases/latest). Esta coleção preserva a versão 3.0.0 e os endereços anteriores para instalações existentes.

Coleção de skills e recursos de apoio para assistentes de IA, com foco em acessibilidade digital, qualidade, autonomia e produtividade responsável.

Uma skill é um pacote de instruções e referências que o assistente consulta quando a tarefa pede. Este repositório reúne instruções especializadas, bibliotecas de referência e materiais de avaliação. Cada skill tem documentação e estrutura próprias.

## Lira 3.0.0

Para experimentar, peça “Lira, revise este formulário pelo teclado e explique como eu consigo reproduzir cada barreira”. A skill funciona sozinha. O plugin reúne a mesma base, quatro especialidades, dois perfis de revisão e ferramentas locais de QA.

- [Instalar e atualizar no Codex, Claude Code e outros agentes](lira/README.md#instalação)
- [Baixar o guia interativo sobre especificações HTML e uso de IA](https://github.com/Ani-s-balbino/skills/raw/refs/heads/main/docs/lira-em-conjunto.html)
- [Consultar o código do guia](docs/lira-em-conjunto.html)
- [Conhecer as ferramentas MCP e os dados de entrada](plugins/lira/README.md)
- [Ler o histórico de mudanças](lira/reports/changelog.md)

## Skills

- **[Lira](lira/README.md)**: acessibilidade, autonomia, inclusão e qualidade para pessoas com deficiência, pessoas neurodivergentes e equipes que planejam, projetam, desenvolvem e mantêm produtos e serviços. Versão 3.0.0. [Instruções da skill](lira/SKILL.md).

### Lira

**LIRA** significa **Leitura, Integração, Resposta e Acessibilidade**. A Lira trata acessibilidade como parte do trabalho desde o planejamento até a manutenção: requisitos, design, conteúdo, desenvolvimento, testes e avaliação. Considera diferentes deficiências, neurodivergências, necessidades combinadas e tecnologias assistivas.

Seu princípio central é **autonomia sem empobrecimento da informação**: preservar conteúdo e funcionalidades, oferecer alternativas equivalentes e avaliar barreiras com critérios verificáveis.

- Apoia a criação, revisão, auditoria e avaliação de sites, aplicativos, documentos, gráficos e mídia.
- Consulta padrões e normas como WCAG 2.2, WAI-ARIA, eMAG, ABNT NBR 17225:2025 (conteúdo web) e ABNT NBR 17060:2022 (aplicativos móveis), observando escopo e situação de cada referência.
- Reúne referências internacionais de componentes, design systems, código, conteúdo, voz e tom, testes e comunidades.
- Inclui planejamento de QA com Playwright e axe-core, roteiros manuais, memória consentida e cenários de avaliação.
- Não inventa atalhos, gestos, versões ou resultados de teste: informa fonte, contexto, tecnologia assistiva e limites do que foi verificado.

## Como usar este repositório

1. Escolha a skill adequada à tarefa.
2. Leia o README da pasta da skill e siga a instalação específica da plataforma.
3. Preserve a estrutura de pastas: o `SKILL.md` pode consultar arquivos de referência por caminhos relativos.
4. Confira versão, limitações e datas das fontes antes de usar orientações que dependem de normas, programas ou plataformas atuais.

Uma skill não cria sozinha memória persistente, ferramentas, permissões, agentes ou integrações. Isso depende dos recursos da plataforma e deve ser configurado separadamente, com autorização quando necessário.

Instalação resumida da Lira no Claude Code: copie a pasta `lira/` para `~/.claude/skills/lira/` (Windows: `%USERPROFILE%\.claude\skills\lira\`) para todos os projetos, ou para `.claude/skills/lira/` dentro de um projeto. O procedimento completo e a atualização estão no [README da Lira](lira/README.md#instalação).

## Estrutura

- `plugins/lira/` contém o pacote pronto para distribuição.
- `.agents/plugins/` e `.claude-plugin/` contêm os catálogos.
- `tests/` e `tools/` reúnem testes e a sincronização do pacote. [Como verificar uma alteração](docs/verificacao.md).

- `README.md`: visão geral desta coleção.
- `LICENSE`: licença padrão do repositório; confira também as licenças específicas de cada skill e de materiais de terceiros.
- `AGENTS.md`: orientações para agentes que trabalham neste repositório.
- `CONTRIBUTING.md`: processo de contribuição.
- `SECURITY.md`: relato responsável de vulnerabilidades.
- `SUPPORT.md`: suporte e dúvidas gerais.
- `CITATION.cff`: metadados para citação acadêmica.
- `lira/`: skill Lira, com `SKILL.md`, `README.md`, `LICENSE`, `modules/`, `references/`, `reports/` e `evals/`.

Novas skills e módulos entram conforme forem implementados e documentados. Componentes e materiais de terceiros mantêm suas próprias licenças e condições de uso.

## Contribuições

Contribuições são bem-vindas, especialmente correções de documentação, fontes confiáveis, exemplos reproduzíveis, avaliações e melhorias que considerem a participação de pessoas com deficiência. Leia o [guia de contribuição](CONTRIBUTING.md) antes de propor mudanças.

## Outras skills e projetos da autora

- [Videlê](https://github.com/Ani-s-balbino/videle): skill audiovisual para transcrição, audiodescrição, guia de estudo e linha do tempo.
- [CareerFlow](https://github.com/Ani-s-balbino/careerflow): skills para análise de currículos, ATS e planejamento de carreira.

## Licença

Este repositório utiliza a [GNU General Public License, versão 3](LICENSE) como licença padrão, salvo indicação explícita em contrário em algum componente ou material. Materiais externos mantêm os direitos e licenças de seus autores; consulte as fontes originais antes de reutilizá-los.
