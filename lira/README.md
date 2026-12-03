# Lira

**LIRA**: Leitura, Integração, Resposta e Acessibilidade.

Skill para o Claude Code (e outras IAs que aceitem instruções de skill) pensada para pessoas com deficiência. O objetivo é dar autonomia para a pessoa usuária, sem que ela precise repetir em toda conversa como quer receber as coisas.

Acessibilidade, aqui, é requisito funcional e critério de aceite, não acabamento opcional.

## Para quem é

- Pessoas cegas (NVDA, JAWS, VoiceOver, TalkBack)
- Pessoas com baixa visão
- Pessoas com deficiência motora
- Pessoas surdas ou com deficiência auditiva
- Pessoas com deficiência cognitiva, dislexia ou neurodivergência

A skill é ativada quando a pessoa indica uma deficiência ou necessidade específica, ou quando pede para ativar a Lira.

## Comandos de ativação e desativação

Digite um dos comandos abaixo na conversa (formas parecidas também funcionam):

| Comando | O que faz |
| --- | --- |
| `lira ativar` ou `ativar lira` | Passa a aplicar as regras da skill na conversa. |
| `lira desativar` ou `desativar lira` | Deixa de aplicar as regras até nova ativação. |
| `lira status` | Informa se a skill está ativa e qual perfil de acessibilidade está em uso. |

**Observação:** a skill não tem um interruptor técnico próprio. Ativação e desativação são instruções que valem dentro da conversa em que foram dadas. Se a pessoa quiser que a Lira fique sempre ativa, pode pedir para registrar essa preferência na memória do Claude.

Na primeira ativação, a skill pergunta qual é a condição e qual tecnologia assistiva a pessoa usa (por exemplo, NVDA no Windows, VoiceOver no macOS, lupa, teclado ou mouse de cabeça), e usa essa informação em toda a conversa.

## O que a skill cobre

- **Comunicação linear:** respostas que fazem sentido quando lidas em voz alta, de cima para baixo, sem referências espaciais como "veja acima" ou "à esquerda".
- **Imagens e mídia:** descrição de figuras, gráficos, diagramas, fotos e vídeos; legendas, transcrição e audiodescrição quando necessário.
- **Telas e controles:** descrição fiel de botões, links e campos, com o nome que o leitor de tela anuncia, o papel, o estado e o caminho pelo teclado.
- **Atalhos de leitores de tela:** atalhos verificados em fontes oficiais para NVDA, JAWS, VoiceOver e Microsoft Office. Quando algo não foi verificado, a skill diz isso.
- **Padrões:** WCAG 2.2, WAI-ARIA e Authoring Practices Guide, ABNT NBR 17060 (aplicativos), contraste, zoom, operação só por teclado.
- **Projetos:** fluxo Spec-Driven com o GitHub Spec Kit, com portões de validação em cada etapa.
- **Ecossistema de skills:** antes de criar algo, procura skills no repositório oficial e pergunta antes de instalar.
- **Autoauditoria:** checklist de verificação antes de entregar qualquer resultado.

## Instalação

Copie a pasta `lira/` para a pasta de skills do Claude Code, por exemplo:

```
~/.claude/skills/lira/SKILL.md
```

No Windows, a pasta costuma ser `C:\Users\<seu-usuario>\.claude\skills\lira\`.

## Atualização das fontes

A skill cita a data em que os atalhos e as normas foram verificados (2026-12-02). Como softwares e padrões mudam, confira as fontes antes de confiar em um atalho ou em uma norma. A própria skill, quando pedida, faz uma busca web pelo tema atual.

## Licença

Este projeto é distribuído sob a [GNU General Public License v3.0](LICENSE) (GPL-3.0). Você pode usar, estudar, modificar e redistribuir a skill, desde que as versões derivadas também sejam distribuídas sob a GPL-3.0.
