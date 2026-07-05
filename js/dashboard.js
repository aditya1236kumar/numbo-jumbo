(() => {
  const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
  const stats = state.stats || {};
  document.querySelector('[data-games-played]') && (document.querySelector('[data-games-played]').textContent = stats.gamesPlayed || 0);
  document.querySelector('[data-time-spent]') && (document.querySelector('[data-time-spent]').textContent = stats.timeSpent || 0);
  document.querySelector('[data-highest-score]') && (document.querySelector('[data-highest-score]').textContent = stats.highestScore || 0);
  document.querySelector('[data-lessons-completed]') && (document.querySelector('[data-lessons-completed]').textContent = stats.lessonsCompleted || 0);
  document.querySelector('[data-stars-earned]') && (document.querySelector('[data-stars-earned]').textContent = stats.stars || 0);
  document.querySelector('[data-achievements]') && (document.querySelector('[data-achievements]').textContent = (stats.achievements || []).length);
  const list = document.querySelector('[data-achievement-list]');
  if (list) list.innerHTML = (stats.achievements || []).map((item) => `<li>${item}</li>`).join('');
})();
