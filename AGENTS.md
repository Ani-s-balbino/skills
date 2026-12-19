# Instruções para agentes que editam este repositório

Este repositório guarda skills para assistentes de IA. A autora é Anicler, analista de acessibilidade digital e QA. Trate-a no feminino e escreva em português brasileiro. Não inclua no repositório informações pessoais ou de saúde dela que ela não tenha publicado.

## Regras

- Leia o `README.md` da skill e o `SKILL.md` antes de editar. Não releia o que não mudou.
- Não faça commit, push nem reescreva histórico sem pedido explícito. Nunca use force push sem confirmação.
- Não acrescente linhas de co-autoria nem de atribuição de ferramenta em commits, pull requests ou comentários. A autoria é só da Anicler.
- Não publique caminhos locais com nome de usuário. Use `%USERPROFILE%` ou `$HOME`. O arquivo `lira/reports/diagnostico-ferramentas.md` já está assim de propósito.
- Preserve `lira/references/serie-2.0-mapa-de-referencias.md` e a seção 16.7 do `SKILL.md`, que dão acesso às 22 referências da série 2.0.
- Informações que mudam (versão, quantidade de referências e de cenários) aparecem em mais de um README. Ao alterar uma, procure e atualize as outras.
- Ao mudar o comportamento esperado da Lira, atualize `lira/reports/changelog.md` e os cenários de `lira/evals/`.
- Não declare que algo foi testado, conforme ou acessível sem dizer escopo, método, ambiente e limites. Nenhuma saída da Lira foi testada com leitor de tela real.

## Formato dos textos

- Sem emojis, sem arte ASCII, sem diagramas em caracteres de desenho de caixa (leitores de tela leem esses símbolos em voz alta). Descreva estruturas em listas aninhadas.
- Tabelas só quando houver dados em colunas de verdade. Prefira listas.
- Evite travessão como recurso recorrente e o contraste artificial "não é X, é Y".
- Blocos de código com a linguagem identificada. Em comandos de PowerShell, um comando por bloco quando forem executados em sequência.

## Verificação antes de entregar

- Rode uma checagem de links relativos nos arquivos `.md`.
- Confira que nenhum arquivo novo tem caminho pessoal, credencial ou dado privado.
- Informe o que foi e o que não foi verificado.
