const storageKey = 'numbo-jumbo-state';
const defaultState = {
  profile: { name: 'Milo', avatar: '🐼', animal: 'Panda', theme: 'light', language: 'en' },
  stats: { gamesPlayed: 0, timeSpent: 0, highestScore: 0, lessonsCompleted: 0, stars: 0, coins: 0, xp: 0, achievements: [], badges: [] },
  progress: { lessons: {}, games: {}, unlockedAvatars: ['🐼', '🐰', '🦁'] },
  settings: { sound: true, music: true, muted: false, fullscreen: false, dailyRewardClaimed: false },
  leaderboard: []
};

let appState = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? { ...defaultState, ...JSON.parse(raw), profile: { ...defaultState.profile, ...(JSON.parse(raw).profile || {}) }, stats: { ...defaultState.stats, ...((JSON.parse(raw).stats || {})) }, progress: { ...defaultState.progress, ...((JSON.parse(raw).progress || {})) }, settings: { ...defaultState.settings, ...((JSON.parse(raw).settings || {})) } } : defaultState;
  } catch (error) {
    return defaultState;
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(appState));
}

function updateStat(key, value) {
  appState.stats[key] = value;
  saveState();
}

function awardReward({ stars = 0, coins = 0, xp = 0, achievement = null, badge = null }) {
  appState.stats.stars += stars;
  appState.stats.coins += coins;
  appState.stats.xp += xp;
  if (achievement) appState.stats.achievements.push(achievement);
  if (badge) appState.stats.badges.push(badge);
  saveState();
}

function markLessonComplete(lesson) {
  appState.progress.lessons[lesson] = true;
  appState.stats.lessonsCompleted += 1;
  awardReward({ stars: 5, coins: 3, xp: 10, achievement: 'Lesson Explorer', badge: 'Bright Spark' });
  saveState();
}

function renderProfileSummary() {
  const profileName = document.querySelector('[data-profile-name]');
  const profileAvatar = document.querySelector('[data-profile-avatar]');
  const profileAnimal = document.querySelector('[data-profile-animal]');
  if (profileName) profileName.textContent = appState.profile.name;
  if (profileAvatar) profileAvatar.textContent = appState.profile.avatar;
  if (profileAnimal) profileAnimal.textContent = appState.profile.animal;
}

function initTheme() {
  document.body.classList.toggle('dark', appState.profile.theme === 'dark');
  document.documentElement.style.setProperty('--bg', appState.profile.theme === 'dark' ? 'linear-gradient(135deg, #1f2340 0%, #2f2d63 45%, #193451 100%)' : 'linear-gradient(135deg, #fff9d8 0%, #ffe0f0 45%, #dff8ff 100%)');
}

function initNavigation() {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('hidden'));
  }
}

function initHomePage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'home') return;
  renderProfileSummary();
  const heroBtn = document.querySelector('[data-scroll-target]');
  if (heroBtn) heroBtn.addEventListener('click', () => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' }));
}

function initCommon() {
  initTheme();
  initNavigation();
  renderProfileSummary();
  bindThemeSwitcher();
  bindLanguageSwitcher();
  bindSoundToggle();
  bindFullscreen();
  initFloatingDecor();
  initCursor();
  initLoadingScreen();
  updateDailyReward();
}

function bindThemeSwitcher() {
  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (!themeToggle) return;
  themeToggle.addEventListener('click', () => {
    appState.profile.theme = appState.profile.theme === 'dark' ? 'light' : 'dark';
    initTheme();
    saveState();
  });
}

function bindLanguageSwitcher() {
  const langSelect = document.querySelector('[data-language-select]');
  if (!langSelect) return;
  langSelect.value = appState.profile.language;
  langSelect.addEventListener('change', (event) => {
    appState.profile.language = event.target.value;
    saveState();
  });
}

function bindSoundToggle() {
  const muteButton = document.querySelector('[data-sound-toggle]');
  if (!muteButton) return;
  muteButton.addEventListener('click', () => {
    appState.settings.muted = !appState.settings.muted;
    muteButton.textContent = appState.settings.muted ? '🔇' : '🔊';
    saveState();
  });
}

function bindFullscreen() {
  const fullButton = document.querySelector('[data-fullscreen]');
  if (!fullButton) return;
  fullButton.addEventListener('click', async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen().catch(() => {});
    } else {
      await document.exitFullscreen().catch(() => {});
    }
  });
}

function initFloatingDecor() {
  const container = document.querySelector('.hero');
  if (!container) return;
  const decorations = ['☁️', '⭐', '🌈', '🦊', '🐻', '🎈'];
  const fragment = document.createDocumentFragment();
  decorations.forEach((icon, idx) => {
    const el = document.createElement('div');
    el.className = idx % 2 ? 'star' : 'cloud';
    el.textContent = icon;
    el.style.left = `${8 + idx * 14}%`;
    el.style.top = `${12 + (idx % 3) * 18}%`;
    el.style.animationDelay = `${idx * 0.4}s`;
    fragment.appendChild(el);
  });
  container.appendChild(fragment);
}

function initCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);
  window.addEventListener('mousemove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.addEventListener('mousedown', () => cursor.classList.add('active'));
  document.addEventListener('mouseup', () => cursor.classList.remove('active'));
}

function initLoadingScreen() {
  const loader = document.querySelector('.loading-screen');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 700);
  });
}

function updateDailyReward() {
  const rewardPanel = document.querySelector('[data-daily-reward]');
  if (!rewardPanel) return;
  rewardPanel.textContent = appState.settings.dailyRewardClaimed ? 'Reward claimed today ✨' : 'Daily reward ready 🌈';
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '1rem';
  toast.style.right = '1rem';
  toast.style.padding = '0.8rem 1rem';
  toast.style.borderRadius = '999px';
  toast.style.background = 'rgba(255,107,107,0.9)';
  toast.style.color = 'white';
  toast.style.zIndex = '4000';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1400);
}

function initRandomMathFact() {
  const facts = [
    'Counting helps your brain grow strong!',
    'Shapes are hiding in every room!',
    'A smile and a try makes learning shine!',
    'Math is a superpower for everyday life!'
  ];
  const fact = document.querySelector('[data-math-fact]');
  if (fact) fact.textContent = facts[Math.floor(Math.random() * facts.length)];
}

function initPage() {
  initCommon();
  initHomePage();
  initRandomMathFact();
  initLearningPage();
  initGamesPage();
  initDashboardPage();
  initProfilePage();
  initLeaderboardPage();
  initCertificatePage();
}

function initLearningPage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'learning') return;
  document.querySelectorAll('[data-lesson]').forEach((lessonCard) => {
    lessonCard.addEventListener('click', () => {
      const lesson = lessonCard.dataset.lesson;
      markLessonComplete(lesson);
      showToast(`${lesson} completed!`);
      lessonCard.querySelector('.progress > span').style.width = '100%';
    });
  });
}

function initGamesPage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'games') return;
  initAdventureGame();
  initAdditionGame();
  initSubtractionGame();
  initShapeGame();
  initMemoryGame();
  initBalloonGame();
}

function initDashboardPage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'dashboard') return;
  renderDashboard();
}

function initProfilePage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'profile') return;
  const form = document.querySelector('#profile-form');
  const avatars = document.querySelectorAll('.avatar-option');
  if (form) {
    form.name.value = appState.profile.name;
    form.animal.value = appState.profile.animal;
    const selected = appState.profile.avatar;
    avatars.forEach((avatar) => avatar.classList.toggle('active', avatar.dataset.avatar === selected));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      appState.profile.name = form.name.value || appState.profile.name;
      appState.profile.animal = form.animal.value || appState.profile.animal;
      appState.profile.avatar = document.querySelector('.avatar-option.active')?.dataset.avatar || appState.profile.avatar;
      saveState();
      showToast('Profile saved!');
      renderProfileSummary();
    });
  }
  avatars.forEach((avatar) => {
    avatar.addEventListener('click', () => {
      avatars.forEach((item) => item.classList.remove('active'));
      avatar.classList.add('active');
    });
  });
}

function initLeaderboardPage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'leaderboard') return;
  renderLeaderboard();
}

function initCertificatePage() {
  if (!document.body.dataset.page || document.body.dataset.page !== 'certificate') return;
  const certName = document.querySelector('[data-cert-name]');
  if (certName) certName.textContent = appState.profile.name;
  document.querySelector('[data-cert-stars]') && (document.querySelector('[data-cert-stars]').textContent = appState.stats.stars);
  document.querySelector('[data-cert-games]') && (document.querySelector('[data-cert-games]').textContent = appState.stats.gamesPlayed);
  document.querySelector('[data-cert-date]') && (document.querySelector('[data-cert-date]').textContent = new Date().toLocaleDateString());
}

function renderDashboard() {
  document.querySelector('[data-games-played]') && (document.querySelector('[data-games-played]').textContent = appState.stats.gamesPlayed);
  document.querySelector('[data-time-spent]') && (document.querySelector('[data-time-spent]').textContent = appState.stats.timeSpent);
  document.querySelector('[data-highest-score]') && (document.querySelector('[data-highest-score]').textContent = appState.stats.highestScore);
  document.querySelector('[data-lessons-completed]') && (document.querySelector('[data-lessons-completed]').textContent = appState.stats.lessonsCompleted);
  document.querySelector('[data-stars-earned]') && (document.querySelector('[data-stars-earned]').textContent = appState.stats.stars);
  document.querySelector('[data-achievements]') && (document.querySelector('[data-achievements]').textContent = appState.stats.achievements.length);
  const list = document.querySelector('[data-achievement-list]');
  if (list) { list.innerHTML = appState.stats.achievements.map((item) => `<li>${item}</li>`).join(''); }
  const bars = document.querySelectorAll('.bar-chart .bar');
  bars.forEach((bar, index) => { bar.style.height = `${30 + (index + 1) * 12}%`; });
}

function renderLeaderboard() {
  const tableBody = document.querySelector('[data-leaderboard-body]');
  if (!tableBody) return;
  const entries = [...appState.leaderboard, { name: appState.profile.name, stars: appState.stats.stars, coins: appState.stats.coins, levels: appState.stats.xp, score: appState.stats.highestScore }].sort((a, b) => b.score - a.score).slice(0, 8);
  tableBody.innerHTML = entries.map((entry, index) => `<tr><td>${index + 1}</td><td>${entry.name}</td><td>${entry.score}</td><td>${entry.stars}</td><td>${entry.coins}</td><td>${entry.levels}</td></tr>`).join('');
}

initPage();
