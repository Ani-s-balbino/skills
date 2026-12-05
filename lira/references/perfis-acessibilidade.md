# Perfis de acessibilidade: visão geral

Use este arquivo para identificar quais necessidades podem estar envolvidas numa tarefa e qual
arquivo detalhado consultar. Perfis descrevem barreiras e necessidades funcionais, não diagnósticos.
Pessoas do mesmo grupo têm necessidades diferentes; não generalize.

Fonte de base: W3C WAI, "Diverse Abilities and Barriers"
(https://www.w3.org/WAI/people-use-web/abilities-barriers/).

## Mapa rápido

| Grupo | Barreiras típicas | Arquivo |
|---|---|---|
| Cegueira | Conteúdo só visual, controles sem nome, foco perdido, tabelas e gráficos sem estrutura | `leitores-de-tela.md` |
| Baixa visão, daltonismo, sensibilidade à luz | Texto que não reflui, contraste baixo, informação só por cor, ofuscamento | `baixa-visao.md` |
| Deficiência motora | Exigir mouse, precisão, arrastar, tempo curto, muitas etapas | `acessibilidade-motora.md` |
| Surdez e perda auditiva | Áudio sem legenda ou transcrição, alertas só sonoros, suporte só por telefone | `acessibilidade-auditiva.md` |
| Fala e comunicação | Canal só por voz ou telefone, reconhecimento de fala que falha com fala atípica | `fala-e-comunicacao.md` |
| Cognitiva, aprendizagem, neurodivergência | Instruções confusas, memória exigida entre etapas, distrações, mudanças imprevisíveis | `acessibilidade-cognitiva.md` |
| Fotossensibilidade, vestibular, sensibilidade sensorial | Flashes, animação automática, parallax, som automático | `sensibilidade-sensorial.md` |

## Surdocegueira

Pessoas surdocegas podem usar linha Braille como saída principal, combinada com leitor de tela
(NVDA, JAWS, VoiceOver e Narrador têm suporte a Braille). Implicações:
- Todo conteúdo de áudio e vídeo precisa de transcrição textual completa, que inclua o que é
  dito e o que é visualmente relevante. Legenda sobre vídeo não chega à linha Braille.
- Mensagens dinâmicas devem estar no DOM como texto (regiões `aria-live`, `role="status"`), não
  só como som ou animação.
- Evite tempos limite curtos: a leitura em Braille é sequencial.
- Comunicação por texto em tempo real deve ser possível em canais de atendimento.

## Deficiências múltiplas

Combine as orientações dos perfis envolvidos e verifique conflitos. Exemplos:
- Baixa visão e deficiência motora: alvos grandes ajudam os dois; zoom alto aumenta a rolagem,
  então reduza etapas.
- Deficiência cognitiva e auditiva: legenda e texto simples ajudam; ofereça também vídeo em
  Libras quando o público usar.
- Leitor de tela e ampliação ao mesmo tempo (comum em perda de visão progressiva, por exemplo
  com ZoomText Fusion): o foco visual precisa acompanhar o foco do leitor.

## Limitações temporárias e situacionais

Braço engessado, olhos dilatados após consulta, ambiente barulhento, sol forte na tela, fadiga
após tratamento. As mesmas soluções servem: teclado completo, legendas, contraste, tempo ajustável.
Não exija que a pessoa se declare "com deficiência" para receber a entrega acessível.

## Como usar com a pessoa

1. Se a pessoa informou tecnologia ou necessidade, vá direto ao arquivo correspondente.
2. Se a tarefa é criar um produto para o público em geral, considere todos os perfis no
   planejamento; acessibilidade não se limita ao perfil de quem pediu.
3. Se não houver informação e ela mudar a entrega, pergunte de forma funcional (ver
   `principios-autonomia.md`, seção 2).
