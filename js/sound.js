(() => {
  const state = JSON.parse(localStorage.getItem('numbo-jumbo-state') || '{}');
  const muted = state.settings?.muted ?? false;
  const soundButton = document.querySelector('[data-sound-toggle]');
  if (soundButton) soundButton.textContent = muted ? '🔇' : '🔊';
  window.playSound = (type = 'click') => {
    if (muted) return;
    const synth = window.AudioContext || window.webkitAudioContext;
    if (!synth) return;
    const ctx = new (synth)();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type === 'correct' ? 'sine' : 'triangle';
    oscillator.frequency.value = type === 'correct' ? 880 : 440;
    gain.gain.value = 0.05;
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.12);
  };
})();
