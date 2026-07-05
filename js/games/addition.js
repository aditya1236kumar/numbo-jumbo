(() => {
  const shell = document.querySelector('[data-game="addition"]');
  if (!shell) return;
  const scoreEl = shell.querySelector('[data-score]');
  const livesEl = shell.querySelector('[data-lives]');
  const levelEl = shell.querySelector('[data-level]');
  const answerZone = shell.querySelector('[data-drop-zone]');
  const options = Array.from(shell.querySelectorAll('.answer-card'));
  const feedback = shell.querySelector('.feedback');
  let score = 0;
  let lives = 3;
  let level = 1;

  const renderQuestion = () => {
    const first = 1 + Math.floor(Math.random() * 5);
    const second = 1 + Math.floor(Math.random() * 5);
    const answer = first + second;
    shell.querySelector('[data-question]').textContent = `${first} + ${second} = ?`;
    options.forEach((card, index) => {
      const value = answer + (index === 0 ? 0 : 1 + Math.floor(Math.random() * 3));
      card.textContent = value;
      card.dataset.value = value;
      card.draggable = true;
      card.addEventListener('dragstart', (event) => event.dataTransfer.setData('text/plain', card.dataset.value));
      card.addEventListener('click', () => checkAnswer(Number(card.dataset.value), answer));
    });
    answerZone.innerHTML = '<div class="badge">Drop the right answer here</div>';
    answerZone.addEventListener('dragover', (event) => { event.preventDefault(); });
    answerZone.addEventListener('drop', (event) => {
      event.preventDefault();
      const value = Number(event.dataTransfer.getData('text/plain'));
      checkAnswer(value, answer);
    });
    scoreEl.textContent = score;
    livesEl.textContent = lives;
    levelEl.textContent = level;
  };

  const checkAnswer = (value, answer) => {
    if (value === answer) {
      feedback.textContent = 'Great job!';
      score += 10;
      level += 1;
      window.playSound?.('correct');
      triggerConfetti();
    } else {
      feedback.textContent = 'Oops!';
      lives -= 1;
      window.playSound?.('wrong');
    }
    saveProgress();
    if (lives > 0) renderQuestion();
  };

  const saveProgress = () => {
    const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
    state.stats = { ...(state.stats || {}), gamesPlayed: (state.stats?.gamesPlayed || 0) + 1, highestScore: Math.max(state.stats?.highestScore || 0, score), stars: (state.stats?.stars || 0) + 1, coins: (state.stats?.coins || 0) + 1 };
    localStorage.setItem('numbo-jumbo-state', JSON.stringify(state));
  };

  renderQuestion();
})();
