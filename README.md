# skills

Coleção pública de skills para o Claude Code, com foco em acessibilidade digital e autonomia de pessoas com deficiência.

Uma skill é um pacote de instruções e referências que o Claude carrega quando a tarefa pede. Cada pasta deste repositório é uma skill independente.

## Skills

| Skill | Para que serve |
| --- | --- |
| [lira](lira/) | Consultora de acessibilidade digital, autonomia e engenharia de qualidade acessível, para pessoas com deficiência e para quem cria produtos para elas. |

### Lira

**LIRA**: Leitura, Integração, Resposta e Acessibilidade. Versão 2.2.0.

- Atende pessoas com deficiência visual (cegueira e baixa visão), motora, auditiva, de fala e comunicação, cognitiva e com sensibilidade sensorial.
- Cria, revisa, audita e testa a acessibilidade de sites, apps, documentos, gráficos e mídia, com WCAG, ARIA, eMAG e ABNT NBR 17060.
- Tem 26 referências técnicas (22 da série 2.0 e 4 da biblioteca internacional de padrões, design systems, linguagem e ferramentas), ciclo de QA com Playwright e axe-core, memória consentida e uma suíte de 17 cenários de avaliação mais os cenários de validação de fontes.
- Nunca inventa atalhos, gestos ou normas: cita a fonte, o leitor de tela e a versão.

Detalhes, comandos e exemplos estão no [README da Lira](lira/README.md).

## Como instalar

Copie a pasta da skill para a pasta de skills do Claude Code:

- Para todos os projetos: `~/.claude/skills/` (no Windows, `%USERPROFILE%\.claude\skills\`).
- Só para um projeto: `.claude/skills/` dentro do projeto.

Depois, reinicie o Claude Code.

## Outras skills da mesma autora

- [Videlê](https://github.com/Ani-s-balbino/videle) (vídeo + ler): transcrição, audiodescrição, guia de estudo e linha do tempo de vídeos, com processamento local sempre que possível.
- [careerflow](https://github.com/ani-s-balbino/careerflow): análise de currículos, ATS e plano de carreira.

## Licença

GNU GPL v3. Veja o arquivo [LICENSE](LICENSE).
