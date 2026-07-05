(() => {
  const createDecor = (count, className, parent) => {
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('div');
      el.className = className;
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `${Math.random() * 100}%`;
      el.style.animationDelay = `${Math.random() * 2}s`;
      parent.appendChild(el);
    }
  };

  const hero = document.querySelector('.hero');
  if (hero) {
    createDecor(10, 'star', hero);
    createDecor(4, 'cloud', hero);
  }
})();
