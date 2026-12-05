// Testes com Testing Library + Vitest (jsdom).
import { describe, it, expect, beforeEach } from 'vitest';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { criarAbas } from './abas.js';

describe('abas', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="raiz"></div>';
    criarAbas(document.getElementById('raiz'), [
      { titulo: 'Perfil', conteudo: 'Dados do perfil' },
      { titulo: 'Segurança', conteudo: 'Senha e 2FA' },
      { titulo: 'Notificações', conteudo: 'Preferências' },
    ]);
  });
  it('primeira aba selecionada', () => {
    expect(screen.getByRole('tab', { name: 'Perfil' })).toHaveAttribute('aria-selected', 'true');
  });
  it('seta para a direita move para a próxima aba', async () => {
    screen.getByRole('tab', { name: 'Perfil' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Segurança' })).toHaveFocus();
  });
  it('painel ligado à aba', () => {
    expect(screen.getByRole('tabpanel', { name: 'Perfil' })).toBeVisible();
  });
});
