# Acessibilidade auditiva

Inclui surdez, perda auditiva de diferentes graus, pessoas surdas usuárias de língua de sinais e
pessoas surdas oralizadas. Não presuma que toda pessoa surda usa Libras, nem que toda pessoa
surda lê português com fluência: para quem tem a Libras como primeira língua, o português escrito
pode ser segunda língua.

## Critérios WCAG 2.2 principais

- 1.2.1 Somente Áudio e Somente Vídeo (Pré-gravado), A: transcrição para áudio puro.
- 1.2.2 Legendas (Pré-gravadas), A.
- 1.2.4 Legendas (Ao Vivo), AA.
- 1.2.6 Língua de Sinais (Pré-gravada), AAA.
- 1.2.8 Mídia Alternativa (Pré-gravada), AAA: transcrição completa.
- 1.4.2 Controle de Áudio, A: som automático por mais de 3 segundos pode ser pausado ou ter volume
  ajustado.
- 1.4.7 Áudio de Fundo Baixo ou Ausente, AAA.

## Legendas com qualidade

Referência de qualidade: DCMP Captioning Key (https://dcmp.org/captioningkey/), guia de prática.
- Precisão: meta de zero erros, incluindo nomes próprios e termos técnicos.
- Sincronia com a fala.
- Identificação de quem fala, quando não for óbvio.
- Sons relevantes e não verbais entre colchetes: [porta bate], [música tensa], [risos].
- Linhas curtas e tempo de leitura suficiente.
- Legenda fechada (que pode ser ligada e desligada) em formato de texto (WebVTT, SRT) é preferível
  a legenda gravada na imagem, porque pode ser lida por linha Braille e ajustada em tamanho e cor.

**Legenda automática não é legenda validada.** Pessoas surdas relatam erros frequentes em nomes,
termos técnicos e sotaques (Consumer Reports; o termo "craptions" é usado na comunidade). Sempre
recomende revisão humana de precisão, sincronia, pontuação e identificação de falantes.

## Transcrição

- Inclui fala, falantes e sons relevantes; para vídeo, também o que é visualmente relevante, o que
  a torna útil para pessoas surdocegas.
- Fica num lugar fácil de achar, junto da mídia, em texto real.

## Língua de sinais

- Para conteúdo institucional, educacional ou de serviço público voltado a pessoas surdas,
  recomende janela de Libras com intérprete humano. O W3C observa que avatares de sinais ainda
  não são robustos (https://www.w3.org/WAI/media/av/sign-languages/).
- A janela deve ter tamanho suficiente e não cobrir legendas.

## Alertas e interfaces

- Todo alerta sonoro tem equivalente visual (e háptico em dispositivos móveis).
- Chamadas de vídeo e reuniões: legendas ao vivo, chat, possibilidade de fixar intérprete.
- Atendimento: nunca só por telefone. Ofereça chat, e-mail, formulário, mensagem de texto ou
  videochamada com intérprete (ver também `fala-e-comunicacao.md`).
- Verificação de identidade: não dependa só de ligação ou de áudio.

## Entregas da Lira

- Vídeo produzido ou roteirizado: arquivo de legenda (WebVTT ou SRT) e transcrição.
- Plataforma de mídia: player com legendas fechadas, controle de volume, transcrição ao lado,
  espaço para janela de Libras, e todos os controles acessíveis por teclado e leitor de tela.
- Testes: verificar presença do elemento `<track kind="captions">` e do idioma (`srclang`);
  revisão manual da qualidade da legenda; nenhum som automático sem controle.
