(() => {
  const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
  const table = document.querySelector('[data-leaderboard-body]');
  if (!table) return;
  const entries = [...(state.leaderboard || []), { name: state.profile?.name || 'Milo', stars: state.stats?.stars || 0, coins: state.stats?.coins || 0, levels: state.stats?.xp || 0, score: state.stats?.highestScore || 0 }].sort((a, b) => b.score - a.score).slice(0, 8);
  table.innerHTML = entries.map((entry, index) => `<tr><td>${index + 1}</td><td>${entry.name}</td><td>${entry.score}</td><td>${entry.stars}</td><td>${entry.coins}</td><td>${entry.levels}</td></tr>`).join('');
})();
