# Fotossensibilidade, epilepsia, movimento e sensibilidade sensorial

Inclui epilepsia fotossensível, distúrbios vestibulares (tontura, náusea com movimento),
enxaqueca, sensibilidade a luz, a sons e a estímulos em excesso.

## Critérios WCAG 2.2

- 2.3.1 Três Flashes ou Abaixo do Limite, A: nada pisca mais de três vezes por segundo, ou fica
  abaixo dos limites de flash geral e de vermelho.
- 2.3.2 Três Flashes, AAA: nada pisca mais de três vezes por segundo.
- 2.3.3 Animação a partir de Interações, AAA: animação disparada por interação pode ser desligada.
- 2.2.2 Pausar, Parar, Ocultar, A: movimento, rolagem ou piscar automáticos por mais de 5 segundos
  podem ser pausados, parados ou ocultados.
- 1.4.2 Controle de Áudio, A.

## Regras

1. **Nada de flash por padrão.** Sem efeitos estroboscópicos, vermelho saturado piscando ou
   transições rápidas de alto contraste. Passar no teste de flash (Harding ou PEAT) não garante
   segurança (Epilepsy Action, Reino Unido); evite o efeito.
2. **Aviso antes de conteúdo com flash inevitável** (vídeo de terceiros, jogo), com opção de não
   iniciar.
3. **Respeite `prefers-reduced-motion`.** Em CSS e em JavaScript (`matchMedia` com escuta de
   mudança). Troque animações por variante estática ou transição simples de opacidade, não só
   desligue (WebKit).
4. **Sem parallax por padrão.** É gatilho clássico de tontura e náusea (web.dev).
5. **Controle explícito na interface:** botão "Pausar animações" visível, além da preferência do
   sistema, porque nem todos sabem configurar o sistema.
6. **Carrosséis e vídeos de fundo:** não iniciar sozinhos; se iniciarem, botão de pausa acessível
   e visível.
7. **Som:** nunca tocar sozinho; se tocar, parar ou ajustar volume no início da página.
8. **Alertas:** não piscar a tela inteira para chamar atenção. Use mensagem estável com ícone e
   texto.
9. **Rolagem suave** (`scroll-behavior: smooth`) também deve respeitar reduced motion.

## Exemplo de CSS

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Esse bloco é um ponto de partida. Revise animações que transmitem informação (por exemplo, um
indicador de carregamento) para que continuem compreensíveis de forma estática.

## Testes

- Playwright: `page.emulateMedia({ reducedMotion: 'reduce' })` e verificar que animações foram
  removidas ou substituídas (por exemplo, `getComputedStyle(el).animationName`).
- Verificar que todo movimento automático tem pausa acessível por teclado e leitor de tela.
- Vídeos e animações com flash: ferramenta de análise de flash (PEAT, da Trace Center) e revisão
  humana.
