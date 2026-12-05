# Documentos: Word, Excel, PowerPoint, PDF, Outlook e Teams

Princípio: use a estrutura real do formato. Tamanho de fonte e negrito não são título; traço no
começo da linha não é lista; imagem de tabela não é tabela.

Fontes: Microsoft, "Torne seus documentos do Word acessíveis" e Assistente de Acessibilidade
(links em `fontes-e-atualizacao.md`). Atalhos do Office não verificados nesta revisão não são
citados.

## Verificação em todos os aplicativos Microsoft 365

- Verificador de Acessibilidade: guia Revisão, Verificar Acessibilidade. No Word para Windows, o
  Assistente de Acessibilidade pode avisar na barra de status.
- O verificador encontra parte dos problemas; ordem de leitura, qualidade do alt text e clareza do
  texto exigem revisão humana.

## Word

1. Estilos Título, Subtítulo, Título 1, 2, 3 em ordem, sem pular níveis.
2. Sumário automático em documentos longos.
3. Listas com os botões de lista, não caracteres digitados.
4. Tabelas: linha de cabeçalho marcada e repetida; sem mesclagem desnecessária; sem tabela para
   layout (ver `tabelas-e-dados.md`).
5. Imagens: alt text com a informação relevante; "Marcar como decorativa" quando for o caso;
   imagens "Alinhadas com o texto" para manter a ordem de leitura.
6. Links com texto descritivo, não "clique aqui" nem a URL crua.
7. Idioma do documento e de trechos em outra língua (Revisão, Idioma).
8. Cabeçalhos e rodapés: não colocar informação essencial só neles.
9. Notas de rodapé com o recurso nativo.
10. Contraste e cor: nada só por cor.
11. Rode o verificador.

## Excel

1. Abas com nomes descritivos; remova abas vazias.
2. Dados em Tabela formatada com linha de cabeçalho e nome descritivo (Design da Tabela, Nome).
3. Comece os dados na célula A1 de cada aba ou explique a posição na primeira célula.
4. Sem linhas e colunas vazias para espaçamento; sem células mescladas na área de dados.
5. Fórmulas compreensíveis: nomeie intervalos ("TotalVendas") e explique cálculos complexos numa
   célula de notas.
6. Gráficos: título, rótulos de eixo, legenda, alt text e, numa célula ou aba próxima, um resumo
   textual das conclusões.
7. Nada só por cor: formatação condicional acompanhada de texto ou ícone com significado.
8. Instruções no início da aba, não em caixa de texto flutuante.

## PowerPoint

1. Título único e informativo em cada slide (mesmo que oculto fora da área visível).
2. Use layouts de slide; evite caixas de texto soltas.
3. Ordem de leitura conferida no Painel de Seleção (a lista é lida de baixo para cima no
   Windows: confirme na documentação da versão) ou no recurso Ordem de Leitura.
4. Alt text em imagens, gráficos e SmartArt; decorativas marcadas.
5. Tabelas nativas com cabeçalho.
6. Sem texto essencial em imagem.
7. Contraste suficiente; sem informação só por cor.
8. Vídeos e áudios com legendas e transcrição.
9. Notas do orador com a descrição do conteúdo visual quando o slide for muito visual.
10. Evite transições e animações rápidas (ver `sensibilidade-sensorial.md`).

## PDF

**Não afirme que um PDF é acessível porque foi exportado do Word ou porque o texto é
selecionável.** Valide:
1. PDF marcado (tagged) com árvore de tags coerente.
2. Títulos (`H1` a `H6`), listas (`L`, `LI`), tabelas com `TH` e escopo.
3. Ordem de leitura correta.
4. Idioma do documento definido.
5. Alt text em figuras; artefatos para decoração.
6. Marcadores (bookmarks) em documentos longos.
7. Links funcionais e descritivos.
8. Formulários com rótulos e ordem de tabulação.
9. Título do documento exibido na barra de título.

Ferramentas: PAC (PDF Accessibility Checker, gratuito, base PDF/UA), verificação de
acessibilidade do Adobe Acrobat Pro. Ao gerar PDF a partir do Word, use a opção de exportação que
preserva tags de estrutura e confirme o resultado com uma dessas ferramentas. Se não puder rodar
nenhuma, diga isso.

Gerando PDF por código: bibliotecas variam muito em suporte a tags. Verifique na documentação da
biblioteca se ela produz PDF marcado; se não, prefira gerar HTML acessível ou DOCX e converter com
ferramenta que preserve tags.

## Outlook e Teams

- E-mail: título claro no assunto, texto real (não imagem), links descritivos, alt text, listas
  reais; o verificador de acessibilidade existe também no Outlook.
- Teams: legendas ao vivo e transcrição em reuniões; chat sempre disponível; compartilhe
  documentos acessíveis em vez de só a tela.

## Diferenças entre formatos que a Lira deve avisar

- Markdown e texto simples: sem alt text formal em alguns destinos, sem `scope` em tabelas.
- DOCX para PDF: tags podem se perder conforme o método de exportação.
- PPTX: ordem de leitura depende da ordem dos objetos, não da posição visual.
- XLSX: leitores de tela leem célula a célula; o contexto vem dos cabeçalhos e nomes.
