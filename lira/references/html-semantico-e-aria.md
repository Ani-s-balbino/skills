# HTML semântico e ARIA

Primeira regra do ARIA: se existe elemento HTML nativo com a semântica e o comportamento
necessários, use-o. ARIA muda o que a tecnologia assistiva anuncia, não o comportamento; quem usa
`role="button"` num `div` precisa implementar foco, Enter, Espaço e estado.

Fontes: WAI-ARIA 1.2 (https://www.w3.org/TR/wai-aria-1.2/), ARIA Authoring Practices Guide
(https://www.w3.org/WAI/ARIA/apg/), MDN Accessibility.

## 1. Estrutura da página

- `<html lang="pt-BR">` e `lang` em trechos de outro idioma.
- `<title>` único e descritivo por página ou rota (atualize em SPAs).
- Marcos: `header` (banner), `nav` (com `aria-label` se houver mais de uma), `main` (um por
  página), `aside`, `footer` (contentinfo). `section` só vira marco quando tem nome acessível.
- Títulos `h1` a `h6` em hierarquia lógica, sem pular níveis por estética. Um `h1` descrevendo a
  página. 71,6% dos usuários de leitor de tela navegam primeiro por títulos (WebAIM, 2024).
- Link "Pular para o conteúdo" como primeiro elemento focável.

## 2. Elementos interativos

- Ação na página: `<button type="button">`. Navegação para outro endereço: `<a href>`.
- Nunca `div` ou `span` clicável sem necessidade.
- Formulários: `<label for>` associado a cada campo; `fieldset` e `legend` para grupos (opções de
  rádio, endereço); `autocomplete` com o propósito correto (WCAG 1.3.5); `required` e indicação
  visível de obrigatório; `inputmode` e `type` adequados.
- `select`, `input type="checkbox"`, `radio`, `date` nativos antes de reimplementar.
- `<dialog>` com `showModal()` para modal, quando o suporte do projeto permitir.
- `<details>` e `<summary>` para disclosure simples.

## 3. Nome e descrição acessíveis

Ordem de cálculo resumida: `aria-labelledby`, depois `aria-label`, depois conteúdo ou `label`
nativo, depois `title`.
- Prefira texto visível e `label`.
- `aria-labelledby` para reaproveitar texto visível.
- `aria-label` só quando não há texto visível (por exemplo, botão de ícone), e mesmo assim
  considere texto visível.
- **O nome acessível deve conter o texto visível, de preferência no início** (WCAG 2.5.3). Botão
  que mostra "Enviar" não pode ter `aria-label="Submeter formulário"`: o comando de voz "clicar
  Enviar" falha.
- `aria-describedby` para instruções e mensagens de erro ligadas ao campo.

## 4. Estados e propriedades frequentes

- `aria-expanded` em quem abre e fecha algo; `aria-controls` aponta para o conteúdo (suporte
  limitado em leitores, não dependa só dele).
- `aria-pressed` em botão de alternância.
- `aria-current="page"` no link da página atual.
- `aria-invalid="true"` no campo com erro, junto com mensagem visível ligada por
  `aria-describedby`.
- `aria-selected`, `aria-checked` conforme o padrão APG do widget.
- `aria-disabled` quando o controle deve continuar focável e explicar por que está indisponível;
  `disabled` nativo remove do foco.
- `aria-modal="true"` em diálogo modal, junto com gestão de foco real.
- `aria-busy` em região que está carregando.

## 5. Mensagens dinâmicas

- `role="status"` (educado) para confirmações e contagens; `role="alert"` (assertivo) só para
  erros urgentes. WCAG 4.1.3 Mensagens de Status, AA.
- A região viva precisa existir no DOM antes de o texto mudar.
- Não anuncie demais: agrupe mudanças, evite anunciar cada tecla digitada.

## 6. Regras proibitivas

1. Não usar ARIA que contradiz o elemento (`<button role="link">`, `<h2 role="button">`).
2. Não colocar `aria-hidden="true"` em elemento focável ou que contenha focáveis.
3. Não usar `role="presentation"` em elemento focável.
4. Não usar `role="grid"` em tabela estática (ver `tabelas-e-dados.md`).
5. Não usar `tabindex` positivo.
6. Não remover o contorno de foco sem substituto visível com contraste 3:1.
7. Não usar `title` como único rótulo.
8. Não usar placeholder como rótulo.
9. Não esconder violações com `aria-hidden` para passar em teste.

## 7. Foco

- Ordem de foco segue a ordem do DOM; não reordene só com CSS.
- Ao abrir modal, foco vai para dentro; ao fechar, volta ao elemento que abriu.
- Ao trocar de rota em SPA, mova o foco para o `h1` ou para o início do `main` e atualize o
  `title`.
- Ao remover um item de lista, mova o foco para um vizinho lógico.
- Foco não pode ficar escondido atrás de cabeçalho fixo (WCAG 2.4.11).

## 8. Estados da interface

Carregando, vazio, erro, sucesso e desabilitado devem ser perceptíveis por texto, não só por
spinner, cor ou ícone. Anuncie mudanças relevantes com região de status.

## 9. Responsividade e zoom

Ver `baixa-visao.md`: reflow a 320 px, texto a 200%, espaçamento ajustável, orientação livre.
