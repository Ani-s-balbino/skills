# Segurança

Uma skill é um conjunto de instruções que o assistente de IA segue. Por isso, os riscos deste repositório são diferentes dos de um programa: o problema típico é uma instrução que leve o assistente a vazar dados, executar comandos indevidos, ignorar regras da pessoa ou afirmar algo falso com confiança.

## O que reportar

- Instrução ou trecho que possa induzir o assistente a enviar dados pessoais, credenciais ou arquivos a terceiros.
- Comando em exemplos ou referências que apague, baixe ou execute algo sem aviso e sem confirmação.
- Link que passou a apontar para conteúdo malicioso ou enganoso.
- Credencial, token ou dado pessoal publicado por engano no repositório.
- Conteúdo que possa levar a declarações falsas de conformidade, com risco para quem depende delas.

## Como reportar

1. Se o repositório mostrar a opção **Security**, depois **Report a vulnerability**, use-a. Ela mantém o relato privado.
2. Se essa opção não estiver disponível, abra uma issue pública com um título genérico e **sem detalhes que permitam explorar o problema**, pedindo um canal privado para continuar. Não coloque na issue credenciais, tokens nem dados pessoais.

## O que esperar

Os relatos são analisados pela mantenedora, sem prazo contratual. Um relato de credencial exposta tem prioridade: revogue a credencial você mesma antes de qualquer outra providência, porque remover o arquivo do histórico não desfaz a exposição.

## Antes de instalar qualquer skill

Leia os arquivos e, se possível, faça uma verificação estática com uma ferramenta de escaneamento de skills. Uma verificação automática encontra padrões e não prova que a skill é segura. Isso vale para esta coleção e para qualquer outra.
