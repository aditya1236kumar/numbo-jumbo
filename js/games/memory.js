(() => {
  const shell = document.querySelector('[data-game="memory"]');
  if (!shell) return;
  const cards = Array.from(shell.querySelectorAll('.memory-card'));
  const values = ['1', '2', '3', '4', '1', '2', '3', '4'];
  let flipped = [];
  let matched = 0;
  let moves = 0;
  let timer = 0;
  let started = false;

  const shuffle = (array) => array.sort(() => Math.random() - 0.5);
  const startTimer = () => { if (started) return; started = true; setInterval(() => { timer += 1; shell.querySelector('[data-timer]').textContent = timer; }, 1000); };

  const reset = () => {
    const shuffled = shuffle([...values]);
    cards.forEach((card, index) => {
      card.textContent = '';
      card.classList.remove('flipped', 'matched');
      card.dataset.value = shuffled[index];
      card.onclick = () => flipCard(index);
    });
    shell.querySelector('[data-moves]').textContent = moves;
    shell.querySelector('[data-stars]').textContent = matched;
    startTimer();
  };

  const flipCard = (index) => {
    const card = cards[index];
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
    card.classList.add('flipped');
    card.textContent = card.dataset.value;
    flipped.push(index);
    moves += 1;
    shell.querySelector('[data-moves]').textContent = moves;
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].dataset.value === cards[second].dataset.value) {
        cards[first].classList.add('matched');
        cards[second].classList.add('matched');
        matched += 1;
        window.playSound?.('correct');
        if (matched === 4) triggerConfetti();
      } else {
        setTimeout(() => {
          cards[first].classList.remove('flipped');
          cards[second].classList.remove('flipped');
          cards[first].textContent = '';
          cards[second].textContent = '';
          window.playSound?.('wrong');
        }, 700);
      }
      flipped = [];
    }
  };

  reset();
})();
