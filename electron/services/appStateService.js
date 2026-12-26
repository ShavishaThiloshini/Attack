const settingsService = require('./settingsService');

const state = {
  catVisible: true,
  catPaused: false,
  currentBehavior: 'IDLE',
};

function hydrateFromDatabase() {
  const visible = settingsService.getSetting('cat_visible');
  const paused = settingsService.getSetting('cat_paused');

  state.catVisible = visible !== 'false';
  state.catPaused = paused === 'true';
  return getState();
}

function getState() {
  return { ...state };
}

function setCatVisible(visible) {
  const next = Boolean(visible);
  state.catVisible = next;
  settingsService.setSetting('cat_visible', String(next));
  return getState();
}

function setCatPaused(paused) {
  const next = Boolean(paused);
  state.catPaused = next;
  settingsService.setSetting('cat_paused', String(next));
  return getState();
}

module.exports = {
  hydrateFromDatabase,
  getState,
  setCatVisible,
  setCatPaused,
};
