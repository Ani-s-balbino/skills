# Skills de Ani-s-balbino

Coleção de skills e recursos de apoio para assistentes de IA, com foco em acessibilidade digital, qualidade, autonomia e produtividade responsável.

Uma skill é um pacote de instruções e referências que o assistente carrega quando a tarefa pede. O repositório reúne instruções especializadas, referências técnicas e materiais de avaliação. Cada pasta é uma skill independente, com documentação própria.

## Skills

- **[Lira](lira/README.md)**: acessibilidade, autonomia, inclusão e qualidade, para pessoas com deficiência e para equipes que desenvolvem produtos e serviços. Versão 2.2.0. [Instruções da skill](lira/SKILL.md).

### Lira

**LIRA**: Leitura, Integração, Resposta e Acessibilidade. A Lira trata acessibilidade como parte do trabalho desde o planejamento até a manutenção: design, conteúdo, desenvolvimento e testes. Considera deficiências visuais, auditivas, motoras, de fala e comunicação, cognitivas e sensoriais, neurodivergências e tecnologias assistivas.

O princípio central é **autonomia sem empobrecimento da informação**: preservar conteúdo e funcionalidades, oferecer alternativas equivalentes e avaliar barreiras com critérios verificáveis.

- Cria, revisa, audita e testa a acessibilidade de sites, apps, documentos, gráficos e mídia, com WCAG, ARIA, eMAG e ABNT NBR 17060.
- Tem referências técnicas, ciclo de QA com Playwright e axe-core, memória consentida e cenários de avaliação.
- Nunca inventa atalhos, gestos ou normas: cita a fonte, o leitor de tela e a versão, e diz o que não foi testado.

## Como usar este repositório

1. Escolha a skill adequada à tarefa.
2. Leia o README da pasta da skill e siga a instalação para a sua plataforma.
3. Preserve a estrutura de pastas: a skill abre arquivos de referência por caminhos relativos.
4. Confira versão, limitações e datas das fontes antes de usar orientações que dependem de normas, programas ou plataformas atuais.

Uma skill não cria sozinha memória persistente, ferramentas, permissões, agentes ou integrações. Isso depende da plataforma e precisa ser configurado à parte.

Instalação resumida no Claude Code: a pasta da skill vai em `~/.claude/skills/` (no Windows, `%USERPROFILE%\.claude\skills\`) para todos os projetos, ou em `.claude/skills/` dentro de um projeto. Os comandos completos, que também servem para atualizar, estão no [README da Lira](lira/README.md#instalação).

## Estrutura

- `README.md`: esta página.
- `LICENSE`: GPL-3.0.
- `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `CITATION.cff` e `AGENTS.md`: contribuição, segurança, suporte, como citar e regras para agentes que editem o repositório.
- `lira/`: a skill Lira, com `SKILL.md`, `README.md`, `LICENSE`, `references/`, `reports/` e `evals/`.

Novas pastas e skills entram conforme forem implementadas.

## Contribuições

Contribuições são bem-vindas, em especial correções de documentação, fontes confiáveis, exemplos reproduzíveis, avaliações e melhorias que considerem a participação de pessoas com deficiência. Leia o [guia de contribuição](CONTRIBUTING.md) antes de propor mudanças.

## Outras skills da mesma autora

- [Videlê](https://github.com/Ani-s-balbino/videle) (vídeo + ler): transcrição, audiodescrição, guia de estudo e linha do tempo de vídeos, com processamento local sempre que possível.
- [careerflow](https://github.com/ani-s-balbino/careerflow): análise de currículos, ATS e plano de carreira.

## Licença

Este repositório é distribuído sob a [GNU General Public License, versão 3](LICENSE), salvo indicação explícita em contrário em algum componente ou material de terceiros. Materiais externos mantêm as licenças e os direitos de seus autores; consulte as fontes originais antes de reutilizá-los.
