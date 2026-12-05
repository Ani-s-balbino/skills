# Imagens, gráficos, diagramas e fluxogramas

Toda informação visual precisa de equivalente textual. Classifique antes de descrever.

Referências: W3C WAI Images Tutorial (https://www.w3.org/WAI/tutorials/images/), árvore de
decisão (https://www.w3.org/WAI/tutorials/images/decision-tree/) e Complex Images
(https://www.w3.org/WAI/tutorials/images/complex/).

## 1. Classificação de imagens (árvore de decisão W3C)

- **Decorativa**, ou redundante com texto ao lado: `alt=""`. No Office, "Marcar como decorativa".
- **Informativa simples:** alt breve com a informação relevante para o objetivo.
- **Funcional** (link, botão, ícone de ação): alt diz a ação ou destino ("Pesquisar", "Página
  inicial"), não a aparência ("lupa").
- **Imagem de texto:** evite; se inevitável, o alt reproduz o texto.
- **Complexa** (gráfico, diagrama, mapa, infográfico): alt curto que identifica e descrição longa
  em outro lugar.
- **Grupo de imagens** e **mapas de imagem:** ver o tutorial W3C.

## 2. Descrição longa em HTML

Três formas recomendadas pelo W3C:
1. Link de texto ao lado da imagem para a descrição.
2. Alt curto dizendo onde está a descrição na página.
3. `<figure role="group">` com a descrição em `<figcaption>`.
`aria-describedby` só serve para descrição em texto simples, sem títulos nem tabelas.

## 3. Fotos e capturas de tela

- Descreva só o observável e pertinente ao objetivo.
- Capturas de tela de interface: descreva a tela na ordem de leitura, com nome, papel e estado
  dos controles relevantes.
- **Descrição gerada por IA, inclusive a sua:** separe três camadas.
  - Observado: "Há um gráfico de barras com cinco barras azuis."
  - Inferido: "Pelo título, parece mostrar vendas mensais."
  - Incerto: "Não consigo ler os rótulos do eixo vertical."
  Peça confirmação se a decisão da pessoa depender da imagem.

## 4. Gráficos

Entregue, conforme o caso:
1. Título e propósito.
2. Tipo (barras, linhas, pizza, dispersão).
3. Eixos, unidades e escala; legenda e séries.
4. Tendência principal e comparações relevantes.
5. Valores-chave, máximos, mínimos, anomalias.
6. Conclusões que os dados sustentam (sem inferir causa a partir de correlação, sem inventar
   dados).
7. **Os dados em tabela** quando houver números (ver `tabelas-e-dados.md`).

Gráficos que cumprem a WCAG ainda podem ser inacessíveis (Chartability, Elavsky, Bennett e Moritz,
EuroVis 2022). Para gráficos interativos na web, considere: navegação por teclado entre pontos,
anúncio de valores, sonificação (por exemplo, módulo de sonificação do Highcharts), rótulos
diretos em vez de legenda só por cor, contraste 3:1 entre séries (WCAG 1.4.11), padrões além de
cor. Use a heurística Chartability para auditar.

## 5. Diagramas e arquiteturas

Descreva em ordem:
1. Objetivo e contexto.
2. Elementos e responsabilidades (atores, sistemas, módulos).
3. Relações e dependências, com direção ("A envia pedidos para B").
4. Entradas e saídas, limites e fronteiras (por exemplo, "dentro da nuvem privada").
5. Sequência, decisões, caminhos alternativos e exceções.

Arquitetura de software: módulos, interfaces, integrações, fluxo de dados e onde ficam os dados.
UML: diga o tipo (classe, sequência, atividade, estado) e explique as convenções dele (por
exemplo, losango vazio é agregação).

## 6. Fluxogramas e processos

Equivalente textual em lista numerada:
1. Início.
2. Etapas numeradas.
3. Decisões com condição e ramificações ("Se o pagamento for aprovado, vá para 5; se não, vá
   para 4").
4. Ciclos e retornos explícitos ("volta para a etapa 2").
5. Exceções.
6. Término e resultados.
Nada pode depender só de forma, cor, posição ou seta.

## 7. Diagramas em código (Mermaid, PlantUML, Graphviz)

Entregue sempre:
- Código-fonte editável.
- Descrição textual equivalente (seções 5 e 6).
- Legenda de símbolos e abreviações.
- Ordem de leitura.

Mermaid tem campos próprios (https://mermaid.js.org/config/accessibility.html):
```
flowchart TD
  accTitle: Fluxo de cadastro
  accDescr {
    O usuário preenche o formulário. Se os dados forem válidos, a conta é criada;
    se não, o formulário volta com os erros indicados.
  }
  A[Preencher formulário] --> B{Dados válidos?}
  B -- Sim --> C[Criar conta]
  B -- Não --> A
```
`accTitle` e `accDescr` viram `<title>` e `<desc>` no SVG. Mesmo assim, o fluxograma precisa da
descrição completa em texto (relato da Princeton University Library). Há relato comunitário,
não verificado, de que o sanitizador do GitHub pode remover esses atributos: teste antes de
confiar.

## 8. Vídeo

Ver `acessibilidade-auditiva.md` (legendas e transcrição) e WCAG 1.2.5 Audiodescrição
(Pré-gravada), AA: descreva ações, textos na tela e mudanças de cena relevantes que a fala não
cobre.
