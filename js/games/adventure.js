(() => {
  const shell = document.querySelector('[data-game="adventure"]');
  if (!shell) return;
  const options = shell.querySelectorAll('.choice-btn');
  const feedback = shell.querySelector('.feedback');
  const scoreEl = shell.querySelector('[data-score]');
  const starsEl = shell.querySelector('[data-stars]');
  const levelEl = shell.querySelector('[data-level]');
  let score = 0;
  let stars = 0;
  let level = 1;
  const answers = [3, 5, 7, 9];

  const renderQuestion = () => {
    const target = answers[level - 1] || 9;
    shell.querySelector('[data-question]').textContent = `Pick the number ${target}`;
    options.forEach((button, index) => {
      button.textContent = target + index;
      button.dataset.value = target + index;
      button.onclick = () => checkAnswer(Number(button.dataset.value), target);
    });
    levelEl.textContent = level;
    scoreEl.textContent = score;
    starsEl.textContent = stars;
  };

  const checkAnswer = (value, target) => {
    if (value === target) {
      feedback.textContent = 'Amazing!';
      score += 10;
      stars += 1;
      level += 1;
      window.playSound?.('correct');
      triggerConfetti();
    } else {
      feedback.textContent = 'Try again!';
      window.playSound?.('wrong');
    }
    saveProgress();
    if (level <= 4) renderQuestion();
  };

  const saveProgress = () => {
    const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
    state.stats = { ...(state.stats || {}), gamesPlayed: (state.stats?.gamesPlayed || 0) + 1, highestScore: Math.max(state.stats?.highestScore || 0, score), stars: (state.stats?.stars || 0) + (stars > 0 ? 1 : 0), coins: (state.stats?.coins || 0) + 1 };
    state.leaderboard = [...(state.leaderboard || []), { name: state.profile?.name || 'Milo', score, stars, coins: 1, levels: level }];
    localStorage.setItem('numbo-jumbo-state', JSON.stringify(state));
  };

  renderQuestion();
})();

function triggerConfetti() {
  for (let i = 0; i < 24; i += 1) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = ['#ff6b6b', '#ffd166', '#4ecdc4', '#7b61ff'][i % 4];
    piece.style.animationDuration = `${1.6 + Math.random() * 0.8}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2400);
  }
}
