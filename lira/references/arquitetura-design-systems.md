# Arquitetura, design systems e Spec-Driven Development

Acessibilidade é responsabilidade de arquitetura, não remendo no final. Arquitetura limpa não é
excesso de abstração: quando o elemento nativo resolve, use-o.

## 1. O que avaliar na arquitetura

- Componentes reutilizáveis acessíveis como fonte única (um `Button`, um `Dialog`, um
  `FormField`), para que a correção feita uma vez valha em todo lugar.
- Separação entre semântica (HTML e papéis), comportamento (teclado e foco) e aparência.
- Gestão de foco centralizada (abrir e fechar modal, troca de rota).
- Gestão de estados (carregando, vazio, erro, sucesso, desabilitado) com texto perceptível.
- Serviço único de anúncios (região viva) para mensagens dinâmicas.
- Internacionalização: `lang`, textos de rótulos e mensagens fora do código.
- Tokens de design com contraste validado nos temas claro, escuro e alto contraste.
- Testabilidade: seletores por papel e nome funcionam porque a semântica está certa.
- Documentação e testes de regressão por componente.

## 2. Contrato de componente

Para cada componente reutilizável, documente:

| Campo | Exemplo para um botão de alternância |
|---|---|
| Propósito | Ligar e desligar uma opção imediatamente |
| Papel semântico | `button` com `aria-pressed` |
| Nome acessível | Texto visível do botão |
| Estados | pressionado, não pressionado, desabilitado, foco |
| Eventos | `onToggle(novoEstado)` |
| Teclado | Enter e Espaço alternam |
| Foco | Visível, contraste 3:1, não muda ao alternar |
| Apresentação | Estado indicado por texto ou ícone além da cor; alvo 24 px ou mais |
| Testes | axe; `getByRole('button', { name, pressed })`; teclado; ARIA snapshot |
| Limitações conhecidas | Nenhuma, ou a combinação leitor/navegador com problema |

## 3. Bibliotecas de componentes

Bibliotecas com acessibilidade embutida ajudam, mas não dispensam teste. Exemplos citados em
fontes técnicas: React Aria (Adobe; documentação diz que é testado com NVDA, VoiceOver iOS e
TalkBack), Radix Primitives (documentação diz testar com NVDA, JAWS e VoiceOver e recomenda que
cada equipe teste). Ao escolher, compare cobertura de padrões APG, testes publicados e
flexibilidade. A escolha de biblioteca é decisão da pessoa: apresente opções.

## 4. Spec-Driven Development (GitHub Spec Kit)

Use para tarefas complexas ou quando a pessoa pedir um processo formal. Não imponha em tarefas
simples ou intermediárias (ver SKILL.md, seção 6).

Versão verificada: Spec Kit 1.4.8 (lançamento de 4 de dezembro; documentação atualizada em
04/11/2026). Fonte: https://github.github.com/spec-kit/ e
https://github.github.com/spec-kit/reference/agentic-sdd.html. Instalação documentada:
`uv tool install specify-cli` e `specify init nome-do-projeto`.

Comandos do fluxo (a sintaxe varia por agente: `/speckit.*`, `/speckit-*`, `$speckit-*` ou
`/skill:speckit-*`; confirme como o ambiente da pessoa expõe os comandos):
1. `constitution`: princípios do projeto. Inclua acessibilidade como princípio, com nível WCAG
   alvo, tecnologias assistivas do escopo e regra de testes.
2. `specify`: especificação (o quê e por quê). Inclua requisitos de acesso por perfil.
3. `clarify` (opcional): perguntas para fechar lacunas.
4. `plan`: plano técnico. Inclua semântica, componentes, gestão de foco e estratégia de testes.
5. `checklist` (opcional): qualidade dos requisitos; inclua checklist de acessibilidade.
6. `tasks`: tarefas por fase. Cada tarefa de interface com critério de aceite de acessibilidade
   e teste correspondente.
7. `analyze` (opcional, só leitura): consistência entre spec, plano e tarefas.
8. `implement`: execução.
9. `converge` (opcional): compara o código com spec, plano e tarefas e acrescenta tarefas
   pendentes.

Em cada fase, informe o que foi feito. Peça validação nas fases de especificação e plano em
projetos complexos; nas demais, siga e informe.

## 5. Matriz de requisitos de acessibilidade

| ID | Funcionalidade | Necessidade de acesso | Critério de aceite | Teste | Evidência |
|---|---|---|---|---|---|
| A11Y-01 | Login | Leitor de tela, teclado | Campos com label; erro anunciado e ligado ao campo; colar senha permitido (3.3.8) | Playwright + axe no estado de erro; NVDA manual | Relatório axe; roteiro NVDA |
