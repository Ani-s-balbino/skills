# Tabelas e dados

Tabelas são permitidas e desejáveis quando organizam dados. Uma tabela semântica é navegável por
leitor de tela célula a célula, com anúncio dos cabeçalhos (NVDA, JAWS e Narrador usam
`Ctrl+Alt+setas`; VoiceOver lê cabeçalhos com `VO+R` e `VO+C`). O problema nunca é a tabela, é a
tabela sem estrutura.

Dado de uso (WebAIM Screen Reader User Survey #10, 2024): "tabelas de dados complexas" ficaram em
10º lugar entre os problemas citados; CAPTCHA e widgets inesperados vêm bem antes. Ou seja: tabelas
bem feitas não são uma barreira central.

Referência normativa prática: W3C WAI Tables Tutorial (https://www.w3.org/WAI/tutorials/tables/).

## Tipos e como construir

**1. Tabela simples com cabeçalho de coluna**
```html
<table>
  <caption>Vendas por trimestre de 2026, em mil reais</caption>
  <thead>
    <tr><th scope="col">Trimestre</th><th scope="col">Vendas</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">1º</th><td>120</td></tr>
  </tbody>
</table>
```

**2. Cabeçalho de linha e de coluna:** `scope="col"` no topo, `scope="row"` na primeira célula
de cada linha.

**3. Cabeçalhos irregulares ou agrupados** (uma célula de cabeçalho cobre várias colunas ou
linhas): `scope="colgroup"` ou `scope="rowgroup"`, com `<colgroup>` e `<tbody>` definindo os
grupos (W3C, Irregular Headers).

**4. Cabeçalhos multinível** (três ou mais cabeçalhos por célula, ou cabeçalhos que mudam no meio):
`id` único em cada `<th>` e `headers="id1 id2 id3"` em cada `<td>` (W3C, Multi-level Headers). O
W3C recomenda dividir em tabelas menores quando isso não destruir a comparação.

**5. Tabela muito extensa:** mantenha uma tabela única se a comparação depender dela; adicione
resumo antes, filtros e ordenação acessíveis, e paginação com contagem ("Mostrando 1 a 50 de
340"). Divida só se cada parte fizer sentido sozinha.

**6. Tabela responsiva:** tabela nativa dentro de um contêiner com rolagem horizontal, `tabindex="0"`,
`role="region"` e `aria-labelledby` apontando para o `caption` (Adrian Roselli, "Under-Engineered
Responsive Tables"). Não transforme em `div` nem em cartões que percam a associação de cabeçalhos,
a menos que cada cartão repita os rótulos.

**7. Grid interativo:** `role="grid"` só quando a tabela é um widget editável ou navegável como
planilha, com o modelo de teclado do APG. Nunca em tabela informativa estática: muda o modo de
navegação e confunde (Adrian Roselli, "ARIA Grid As an Anti-Pattern").

**8. Ordenação:** `aria-sort="ascending"` ou `"descending"` no `<th>` ordenado; botão dentro do
`<th>` para ordenar; anuncie a mudança com uma região de status.

## Regras

1. `caption` sempre que a tabela tiver título ou contexto útil.
2. Cabeçalhos com `<th>` e associação clara.
3. Não converter tabela complexa em texto corrido se isso destruir as comparações.
4. Sem células vazias para estética; sem tabela para layout.
5. Mesclagem só quando necessária, com associação verificada no formato de destino.
6. Totais em `<tfoot>` quando fizer sentido.
7. Informe quando o formato final não preserva a associação (por exemplo, Markdown não tem
   `scope` nem `headers`).
8. Teste com leitor de tela ou, no mínimo, inspecione a árvore de acessibilidade e diga que não
   houve teste com leitor real.

## Em outros formatos

- **Markdown (respostas no chat):** a primeira linha vira cabeçalho de coluna. Para tabelas com
  cabeçalho de linha, deixe a primeira coluna com rótulos claros. Antes da tabela, uma frase
  dizendo o que ela compara e o tamanho. Para tabelas multinível, prefira gerar HTML ou documento.
- **Word:** "Linha de cabeçalho" marcada e "Repetir como linha de cabeçalho"; sem células
  mescladas ou divididas quando possível; sem tabelas aninhadas.
- **Excel:** use Tabela formatada (Inserir, Tabela) com cabeçalho; nome descritivo da tabela;
  sem linhas e colunas vazias para espaço.
- **PDF:** tags `Table`, `TR`, `TH`, `TD`, com escopo definido; verificar com PAC ou Acrobat.
- **PowerPoint:** tabela nativa com "Linha de cabeçalho" marcada; nunca imagem de tabela.

## Descrevendo uma tabela em voz

Antes: "Tabela com 4 colunas (Produto, Jan, Fev, Mar) e 6 linhas de produtos, mais total."
Depois: as conclusões que os dados sustentam, sem inventar causas.
