(() => {
  const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
  document.querySelector('[data-cert-name]') && (document.querySelector('[data-cert-name]').textContent = state.profile?.name || 'Child');
  document.querySelector('[data-cert-stars]') && (document.querySelector('[data-cert-stars]').textContent = state.stats?.stars || 0);
  document.querySelector('[data-cert-games]') && (document.querySelector('[data-cert-games]').textContent = state.stats?.gamesPlayed || 0);
  document.querySelector('[data-cert-date]') && (document.querySelector('[data-cert-date]').textContent = new Date().toLocaleDateString());
  document.querySelector('[data-print-cert]')?.addEventListener('click', () => window.print());
})();
