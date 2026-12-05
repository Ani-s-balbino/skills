# Fontes e atualização

## Como atualizar a Lira

1. Antes de afirmar atalho, versão, norma ou comando que pode ter mudado, abra a fonte oficial
   abaixo e cite a data.
2. Se a fonte não abrir (por exemplo, o site da Freedom Scientific recusa leitura automatizada),
   use fonte secundária e diga isso.
3. Ao mudar a skill, registre em `reports/changelog.md` o quê, por quê e a fonte; rode a suíte em
   `evals/`.
4. Datas de consulta desta revisão: 2026-12-05.

## Classificação de confiabilidade

1. Norma ou especificação oficial.
2. Documentação oficial de fabricante.
3. Pesquisa ou estudo técnico.
4. Artigo especializado ou estudo de caso.
5. Experiência ou discussão comunitária.
6. Notícia ou atualização regulatória.

Um relato individual não é consenso nem norma. Medium e blogs complementam, nunca substituem
documentação oficial. Lista completa com resumo de cada fonte: `reports/pesquisa-referencias.md`.

## Fontes oficiais principais

**W3C/WAI (categoria 1)**
- WCAG 2.2: https://www.w3.org/TR/WCAG22/ ; Quick Reference: https://www.w3.org/WAI/WCAG22/quickref/
- WCAG 2.2 em português: https://www.w3.org/Translations/WCAG22-pt-BR/
- WCAG 3.0 (rascunho): https://www.w3.org/TR/wcag-3.0/
- WAI-ARIA 1.2: https://www.w3.org/TR/wai-aria-1.2/ ; APG: https://www.w3.org/WAI/ARIA/apg/
- Tutoriais: imagens https://www.w3.org/WAI/tutorials/images/ ; tabelas
  https://www.w3.org/WAI/tutorials/tables/ ; formulários https://www.w3.org/WAI/tutorials/forms/
- Mídia: https://www.w3.org/WAI/media/av/
- Mobile: https://www.w3.org/WAI/standards-guidelines/mobile/
- Diverse Abilities: https://www.w3.org/WAI/people-use-web/abilities-barriers/
- COGA: https://www.w3.org/WAI/cognitive/ e https://www.w3.org/TR/coga-usable/
- Testes: https://www.w3.org/WAI/test-evaluate/ ; ACT: https://www.w3.org/WAI/standards-guidelines/act/

**Leitores de tela e plataformas (categoria 2)**
- NVDA: https://download.nvaccess.org/documentation/keyCommands.html e
  https://download.nvaccess.org/documentation/pt_BR/userGuide.html
- JAWS: https://www.freedomscientific.com/training/jaws/hotkeys/ (recusa leitura automatizada;
  secundária: https://webaim.org/resources/shortcuts/jaws)
- Narrador: https://support.microsoft.com/windows/8bdab3f4-b3e9-4554-7f28-8b15bd37410a
- VoiceOver macOS: https://support.apple.com/guide/voiceover/welcome/mac
- VoiceOver iOS: https://support.apple.com/guide/iphone/learn-voiceover-gestures-iph3e2e2281/ios
- TalkBack: https://support.google.com/accessibility/android/answer/6151827
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Microsoft Accessibility: https://learn.microsoft.com/en-us/accessibility/
- Word acessível: https://support.microsoft.com/office/c014d8b8-4ef3-4a7a-935d-295663f3343c

**Ferramentas (categoria 2)**
- Playwright: https://playwright.dev/docs/intro ; acessibilidade
  https://playwright.dev/docs/accessibility-testing ; ARIA snapshots
  https://playwright.dev/docs/aria-snapshots
- Playwright MCP: https://playwright.dev/docs/getting-started-mcp ;
  https://playwright.dev/mcp/clients/claude-code ;
  https://playwright.dev/mcp/configuration/browser-extension
- Playwright CLI: https://playwright.dev/docs/getting-started-cli ;
  https://playwright.dev/agent-cli/skills
- axe-core: https://github.com/dequelabs/axe-core ; axe DevTools:
  https://www.deque.com/axe/devtools/extension/
- Accessibility Insights: https://accessibilityinsights.io/
- Claude Code: MCP https://code.claude.com/docs/en/mcp ; plugins
  https://code.claude.com/docs/en/plugins ; skills https://code.claude.com/docs/en/skills ;
  Chrome https://code.claude.com/docs/en/chrome
- Spec Kit: https://github.github.com/spec-kit/
- Mermaid acessibilidade: https://mermaid.js.org/config/accessibility.html

**Brasil**
- LBI: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm
- eMAG: https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/modelo-de-acessibilidade
- CTA IFRS: https://cta.ifrs.edu.br/ ; Cartilha Web para Todos:
  https://cta-ifrs.github.io/Web-para-Todos/exemplos/

**Pesquisa e prática (categorias 3 e 4)**
- WebAIM (pesquisas com usuários, WebAIM Million): https://webaim.org/projects/
- Deque University: https://dequeuniversity.com/
- Chartability: https://dig.cmu.edu/publications/2022-chartability.html
- DCMP Captioning Key: https://dcmp.org/captioningkey/
- Adrian Roselli: https://adrianroselli.com/
- a11ysupport.io: https://a11ysupport.io/

**Comunidades (categoria 5)**
- AppleVis: https://www.applevis.com/
- r/Blind: https://www.reddit.com/r/Blind/ ; r/lowvision, r/deaf, r/accessibility
- Lista de discussão WebAIM: https://webaim.org/discussion/
- Fóruns e listas de usuários do NVDA (nvda-users)
