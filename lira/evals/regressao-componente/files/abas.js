// Componente de abas acessível (padrão APG, ativação automática).
export function criarAbas(raiz, abas) {
  const lista = document.createElement('div');
  lista.setAttribute('role', 'tablist');
  lista.setAttribute('aria-label', 'Seções da conta');
  raiz.appendChild(lista);
  const paineis = [];
  abas.forEach((aba, i) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.id = `aba-${i}`;
    botao.setAttribute('role', 'tab');
    botao.setAttribute('aria-controls', `painel-${i}`);
    botao.textContent = aba.titulo;
    lista.appendChild(botao);
    const painel = document.createElement('div');
    painel.id = `painel-${i}`;
    painel.setAttribute('role', 'tabpanel');
    painel.setAttribute('aria-labelledby', botao.id);
    painel.tabIndex = 0;
    painel.textContent = aba.conteudo;
    raiz.appendChild(painel);
    paineis.push(painel);
  });
  const tabs = () => [...lista.querySelectorAll('[role="tab"]')];
  function selecionar(indice) {
    tabs().forEach((t, i) => {
      const ativo = i === indice;
      t.setAttribute('aria-selected', String(ativo));
      t.tabIndex = ativo ? 0 : -1;
      paineis[i].hidden = !ativo;
    });
    tabs()[indice].focus();
  }
  lista.addEventListener('keydown', (e) => {
    const atual = tabs().indexOf(document.activeElement);
    if (atual < 0) return;
    const n = tabs().length;
    if (e.key === 'ArrowRight') selecionar((atual + 1) % n);
    else if (e.key === 'ArrowLeft') selecionar((atual - 1 + n) % n);
    else if (e.key === 'Home') selecionar(0);
    else if (e.key === 'End') selecionar(n - 1);
    else return;
    e.preventDefault();
  });
  lista.addEventListener('click', (e) => {
    const i = tabs().indexOf(e.target.closest('[role="tab"]'));
    if (i >= 0) selecionar(i);
  });
  tabs().forEach((t, i) => { t.setAttribute('aria-selected', String(i === 0)); t.tabIndex = i === 0 ? 0 : -1; paineis[i].hidden = i !== 0; });
  return { selecionar };
}
