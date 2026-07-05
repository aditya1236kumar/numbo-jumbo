(() => {
  const state = window.__NUMBO_STATE__ || {};
  const avatars = document.querySelectorAll('.avatar-option');
  const form = document.querySelector('#profile-form');

  if (form) {
    form.name.value = state.profile?.name || 'Milo';
    form.animal.value = state.profile?.animal || 'Panda';
    avatars.forEach((avatar) => {
      avatar.classList.toggle('active', avatar.dataset.avatar === state.profile?.avatar);
      avatar.addEventListener('click', () => {
        avatars.forEach((item) => item.classList.remove('active'));
        avatar.classList.add('active');
      });
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const selectedAvatar = document.querySelector('.avatar-option.active')?.dataset.avatar || state.profile?.avatar;
      state.profile = { ...state.profile, name: form.name.value, animal: form.animal.value, avatar: selectedAvatar };
      localStorage.setItem('numbo-jumbo-state', JSON.stringify(state));
      window.location.reload();
    });
  }
})();
