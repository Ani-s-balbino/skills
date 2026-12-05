# Acessibilidade em aplicativos móveis (nativos, híbridos e web móvel)

## Normas e guias

- WCAG 2.2 aplicada ao mobile: W3C WAI Mobile Accessibility
  (https://www.w3.org/WAI/standards-guidelines/mobile/).
- ABNT NBR 17060:2022, Acessibilidade em aplicativos de dispositivos móveis, publicada em
  26/10/2022; 54 requisitos baseados na WCAG em quatro temas: percepção e compreensão, controle e
  interação, mídia, e codificação; cobre apps nativos, web apps, híbridos e sites em celular
  (resumo do CTA do IFRS). A situação de vigência atual não foi confirmada nesta revisão.
- Apple: Human Interface Guidelines, Accessibility
  (https://developer.apple.com/design/human-interface-guidelines/accessibility).
- Android: guias de acessibilidade para desenvolvedores (https://developer.android.com/guide/topics/ui/accessibility).

## Regras centrais

1. **Rótulos:** todo controle com nome acessível. iOS: `accessibilityLabel`, `accessibilityHint`,
   `accessibilityTraits`. Android: `contentDescription` (ou rótulo de texto), `labelFor`.
   Compose: `Modifier.semantics { contentDescription = ... }`. SwiftUI:
   `.accessibilityLabel(...)`. React Native: `accessibilityLabel`, `accessibilityRole`,
   `accessibilityState`. Flutter: `Semantics`.
2. **Ícones decorativos** escondidos da tecnologia assistiva.
3. **Alvos de toque:** Apple recomenda 44 por 44 pontos; Android recomenda 48 por 48 dp; WCAG
   2.5.8 exige no mínimo 24 por 24 px CSS.
4. **Ordem de leitura** lógica; agrupe elementos relacionados (por exemplo, um cartão lido como
   unidade) quando fizer sentido.
5. **Texto dinâmico:** respeite Dynamic Type (iOS) e tamanho de fonte do sistema (Android, use
   `sp`); o layout deve se adaptar sem cortar texto.
6. **Gestos:** toda ação com gesto complexo tem alternativa simples (WCAG 2.5.1); ações
   personalizadas (`accessibilityCustomActions` no iOS, `AccessibilityAction` no Android) para
   deslizar para excluir e similares.
7. **Movimento:** respeite "Reduzir movimento" (iOS) e "Remover animações" (Android).
8. **Orientação:** não travar sem necessidade (WCAG 1.3.4).
9. **Teclado externo e acionadores:** Full Keyboard Access e Controle Assistivo (iOS), Switch
   Access (Android). Foco visível e ordem lógica.
10. **Contraste** e modo escuro conforme `baixa-visao.md`.
11. **Mudanças dinâmicas:** anúncios (`UIAccessibility.post` no iOS; `announceForAccessibility`
    ou regiões vivas no Android) com moderação.

## Testes

Playwright não testa app nativo. Use as ferramentas da plataforma:
- **iOS:** Accessibility Inspector (Xcode), testes com VoiceOver no aparelho, XCUITest com
  `performAccessibilityAudit()` (disponível a partir do Xcode 15; confirme a versão).
- **Android:** Accessibility Scanner (app do Google), Espresso com `AccessibilityChecks`, testes
  com TalkBack, Switch Access e Voice Access no aparelho.
- **React Native e Flutter:** ferramentas de lint e testes da biblioteca, mais teste manual nos
  dois sistemas.
- **Web móvel e híbridos (WebView):** Playwright com emulação de dispositivo cobre layout e DOM,
  mas não o leitor de tela do aparelho. Teste manual com VoiceOver e TalkBack é necessário.

Gestos verificados de VoiceOver iOS e TalkBack: `leitores-de-tela.md`, seções 5 e 6.
