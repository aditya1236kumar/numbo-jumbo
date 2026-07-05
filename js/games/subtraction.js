(() => {
  const shell = document.querySelector('[data-game="subtraction"]');
  if (!shell) return;
  const feedback = shell.querySelector('.feedback');
  const scoreEl = shell.querySelector('[data-score]');
  const starsEl = shell.querySelector('[data-stars]');
  const levelEl = shell.querySelector('[data-level]');
  const choices = Array.from(shell.querySelectorAll('.choice-btn'));
  let score = 0;
  let stars = 0;
  let level = 1;

  const renderQuestion = () => {
    const first = 5 + Math.floor(Math.random() * 4);
    const second = 1 + Math.floor(Math.random() * 3);
    const answer = first - second;
    shell.querySelector('[data-question]').textContent = `${first} - ${second} = ?`;
    choices.forEach((button, index) => {
      const value = index === 0 ? answer : answer + 1 + Math.floor(Math.random() * 2);
      button.textContent = value;
      button.onclick = () => checkAnswer(value, answer);
    });
    scoreEl.textContent = score;
    starsEl.textContent = stars;
    levelEl.textContent = level;
  };

  const checkAnswer = (value, answer) => {
    if (value === answer) {
      feedback.textContent = 'Blastoff!';
      score += 10;
      stars += 1;
      level += 1;
      window.playSound?.('correct');
      triggerConfetti();
    } else {
      feedback.textContent = 'Try another rocket!';
      window.playSound?.('wrong');
    }
    saveProgress();
    renderQuestion();
  };

  const saveProgress = () => {
    const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
    state.stats = { ...(state.stats || {}), gamesPlayed: (state.stats?.gamesPlayed || 0) + 1, highestScore: Math.max(state.stats?.highestScore || 0, score), stars: (state.stats?.stars || 0) + 1, coins: (state.stats?.coins || 0) + 1 };
    localStorage.setItem('numbo-jumbo-state', JSON.stringify(state));
  };

  renderQuestion();
})();
