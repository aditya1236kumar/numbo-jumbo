(() => {
  const shell = document.querySelector('[data-game="balloons"]');
  if (!shell) return;
  const area = shell.querySelector('.balloon-area');
  const feedback = shell.querySelector('.feedback');
  const scoreEl = shell.querySelector('[data-score]');
  const comboEl = shell.querySelector('[data-combo]');
  const levelEl = shell.querySelector('[data-level]');
  let score = 0;
  let combo = 0;
  let level = 1;

  const renderQuestion = () => {
    const first = 1 + Math.floor(Math.random() * 5);
    const second = 1 + Math.floor(Math.random() * 5);
    const answer = first + second;
    shell.querySelector('[data-question]').textContent = `${first} + ${second} = ?`;
    area.innerHTML = '';
    const answers = [answer, answer + 1, answer + 2];
    answers.sort(() => Math.random() - 0.5);
    answers.forEach((value, index) => {
      const balloon = document.createElement('button');
      balloon.className = 'balloon';
      balloon.textContent = value;
      balloon.style.left = `${10 + index * 24}%`;
      balloon.style.top = `${Math.random() * 55 + 20}%`;
      balloon.onclick = () => checkAnswer(value, answer);
      area.appendChild(balloon);
    });
    scoreEl.textContent = score;
    comboEl.textContent = combo;
    levelEl.textContent = level;
  };

  const checkAnswer = (value, answer) => {
    if (value === answer) {
      feedback.textContent = 'Pop! Great job!';
      score += 10;
      combo += 1;
      level += 1;
      window.playSound?.('correct');
      triggerConfetti();
    } else {
      feedback.textContent = 'Try a different balloon!';
      combo = 0;
      window.playSound?.('wrong');
    }
    renderQuestion();
  };

  renderQuestion();
})();
