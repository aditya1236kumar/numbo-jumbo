const STORAGE = {
  key: 'numbo-jumbo-state',
  save(state) {
    localStorage.setItem(this.key, JSON.stringify(state));
  },
  load(defaultState) {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
    } catch {
      return defaultState;
    }
  }
};

window.STORAGE = STORAGE;
