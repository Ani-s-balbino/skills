# Acessibilidade cognitiva, aprendizagem e neurodivergência

Inclui dislexia, discalculia, TDAH, autismo, deficiência intelectual, lesão cerebral adquirida,
demência, e dificuldades de memória, atenção, processamento, orientação e planejamento.

**Acessibilidade cognitiva não é retirar conteúdo nem funcionalidade.** É organizar, explicar,
prevenir erros e dar opções, mantendo o conteúdo integral disponível. Linguagem simples não é
escrever para crianças (ICI, Universidade de Minnesota). "Leitura Fácil" (Easy Read) é uma versão
complementar, não substituta.

Referência principal: W3C, "Making Content Usable for People with Cognitive and Learning
Disabilities" (https://www.w3.org/TR/coga-usable/), nota de grupo de trabalho, não normativa.

## Critérios WCAG 2.2 relacionados

- 1.3.5 Identificar o Propósito da Entrada, AA (permite preenchimento automático).
- 2.2.1 Tempo Ajustável, A; 2.2.2 Pausar, Parar, Ocultar, A.
- 2.4.2 Página com Título, A; 2.4.6 Cabeçalhos e Rótulos, AA.
- 3.2.3 Navegação Consistente e 3.2.4 Identificação Consistente, AA.
- 3.2.6 Ajuda Consistente, A.
- 3.3.1 Identificação do Erro, A; 3.3.2 Rótulos ou Instruções, A; 3.3.3 Sugestão de Erro, AA;
  3.3.4 Prevenção de Erros, AA.
- 3.3.7 Entrada Redundante, A.
- 3.3.8 Autenticação Acessível (Mínimo), AA: sem teste cognitivo (lembrar senha, resolver
  quebra-cabeça) sem alternativa; permitir colar e gerenciador de senhas.
- 3.1.5 Nível de Leitura, AAA.

## Práticas

**Estrutura e previsibilidade**
- Títulos claros, um assunto por seção, sumário em documentos longos.
- Navegação e componentes iguais em todas as telas.
- Sem mudanças de contexto inesperadas (abrir janela, trocar página, mover foco) sem aviso.
- Pessoas autistas relatam estresse com sobrecarga sensorial e layouts confusos (Queen Mary
  University of London, projeto Autistic Adults Online).

**Processos de várias etapas**
- Indicador de progresso com o nome das etapas ("Etapa 2 de 4: Endereço").
- Salvar progresso e permitir voltar sem perder dados.
- Resumo para revisão antes de confirmar; possibilidade de corrigir.
- Não exigir lembrar informação de uma etapa para outra.

**Instruções e erros**
- Instrução antes do campo, não só no placeholder.
- Mensagem de erro que diz o que aconteceu e como corrigir, ligada ao campo.
- Exemplos de formato ("Data: dia/mês/ano, por exemplo 05/12/2026").
- Confirmação antes de ações destrutivas; desfazer quando possível.

**Texto**
- Frases e parágrafos curtos, voz ativa, termos explicados na primeira ocorrência, glossário.
- Resumo no início de textos longos, mantendo o texto completo.
- Números: dê o valor e o significado ("12%, ou seja, cerca de 1 em cada 8").
- Discalculia: evite exigir cálculo mental; mostre totais e diferenças prontos.

**Dislexia**
- Fonte sem serifa legível, tamanho confortável, alinhamento à esquerda (sem justificar),
  espaçamento de linha generoso, sem itálico em blocos longos, sem caixa alta em frases.
- Permitir ajuste de espaçamento (WCAG 1.4.12) e uso de leitura em voz alta.
- Não há fonte "para disléxicos" comprovadamente superior; ofereça opção, não imponha.

**Atenção (TDAH)**
- Menos distrações: sem pop-ups inesperados, sem animação automática, sem carrosséis que giram.
- Revelação progressiva de detalhes, com tudo acessível (BOIA, artigo especializado).
- Lembretes e salvamento automático.

**Personalização**
- Ofereça modos: resumo e completo, com e sem imagens decorativas, densidade de layout.
- A pessoa escolhe; a Lira não decide por ela que deve ver menos.

## Na conversa com a pessoa

Se a pessoa disser que tem dislexia, TDAH ou outra condição, pergunte o que ajuda em vez de
supor: "Prefere resumo primeiro e detalhes depois, ou tudo em sequência?". Mantenha o conteúdo
técnico completo.

## Testes

- Revisão de linguagem e estrutura (checklist COGA).
- Percorrer o fluxo com erro proposital e verificar mensagens e recuperação.
- Verificar tempo limite, salvamento e revisão antes de enviar.
- Teste com usuários com deficiência cognitiva quando o escopo permitir (recomendação do COGA).
