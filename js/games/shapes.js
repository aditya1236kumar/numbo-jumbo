(() => {
  const shell = document.querySelector('[data-game="shapes"]');
  if (!shell) return;
  const shapes = ['Circle', 'Square', 'Triangle', 'Rectangle', 'Star', 'Heart', 'Oval', 'Hexagon'];
  const shapeDisplay = shell.querySelector('[data-shape-display]');
  const buttons = Array.from(shell.querySelectorAll('.choice-btn'));
  const feedback = shell.querySelector('.feedback');
  let score = 0;

  const renderQuestion = () => {
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    shapeDisplay.textContent = shape;
    shapeDisplay.style.fontSize = '2rem';
    buttons.forEach((button) => {
      button.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      button.onclick = () => checkAnswer(button.textContent, shape);
    });
    buttons[Math.floor(Math.random() * buttons.length)].textContent = shape;
    shell.querySelector('[data-score]').textContent = score;
  };

  const checkAnswer = (value, target) => {
    if (value === target) {
      feedback.textContent = 'You found it!';
      score += 10;
      window.playSound?.('correct');
      triggerConfetti();
    } else {
      feedback.textContent = 'Try another shape!';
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
