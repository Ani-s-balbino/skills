# Como contribuir

Obrigada pelo interesse. Este repositório trata acessibilidade como requisito, então o processo de contribuição também precisa ser acessível. Se alguma etapa abaixo for uma barreira para você, diga isso em uma issue e proponha outro caminho. Isso conta como contribuição.

## Formas de contribuir

- Corrigir erros, links quebrados ou trechos desatualizados.
- Propor fontes novas para as referências.
- Acrescentar exemplos de código acessível e, quando útil, o exemplo inacessível correspondente, para comparação.
- Criar ou melhorar cenários de avaliação em `lira/evals/`.
- Relatar barreiras de acessibilidade encontradas na documentação ou no uso da skill.

## Como propor uma mudança

1. Abra uma issue descrevendo a barreira ou o problema, ou vá direto a uma pull request quando a correção for pequena.
2. Para fontes e normas, use fonte primária e informe o endereço, a versão e a data de consulta. Diferencie norma, recomendação, prática de mercado, preferência individual e hipótese.
3. Para código, indique plataforma, versão, licença e tecnologias assistivas usadas no teste. Não apresente um exemplo como pronto para produção sem teste.
4. Informe o que foi testado e o que não foi possível verificar. Simulação, árvore de acessibilidade e ferramenta automática não substituem teste com leitor de tela real nem com pessoas com deficiência.
5. Se a mudança alterar o comportamento esperado da skill, atualize `lira/reports/changelog.md` e os cenários de `lira/evals/`.
6. Escreva em português brasileiro, com linguagem clara e respeitosa. Use "pessoa com deficiência" ou a designação específica. Evite "portador", "sofre de" e narrativas de superação.

## Pessoas com deficiência e tecnologias assistivas

- Relatos de uso real de tecnologias assistivas valem como evidência, desde que informem leitor ou ferramenta, versão, sistema e navegador.
- Ninguém precisa revelar diagnóstico para contribuir.
- Ao revisar, não descarte um relato por ele divergir de uma ferramenta automática. Investigue a diferença.

## O que não enviar

Dados pessoais, diagnósticos, credenciais, cookies, tokens, caminhos do seu computador com nome de usuário e conteúdo de terceiros sem licença que permita a reprodução.

## Antes de enviar

- Confira que os links relativos entre os arquivos `.md` continuam funcionando.
- Confira o fim de linha: o repositório usa `core.autocrlf`, então o Git pode avisar sobre LF e CRLF. O aviso não é erro.

## Licença das contribuições

Ao contribuir, você concorda que sua contribuição será distribuída sob a [GPL-3.0](LICENSE), a mesma licença do projeto.
