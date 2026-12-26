const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('attackAPI', {
  getAppInfo: () => ipcRenderer.invoke('app:get-info'),
  ping: () => ipcRenderer.invoke('app:ping'),

  // App state
  getState: () => ipcRenderer.invoke('state:get'),
  setCatVisible: (visible) => ipcRenderer.invoke('state:set-visible', visible),
  setCatPaused: (paused) => ipcRenderer.invoke('state:set-paused', paused),
  onStateChange: (callback) => {
    const handler = (_event, state) => callback(state);
    ipcRenderer.on('state:changed', handler);
    return () => ipcRenderer.removeListener('state:changed', handler);
  },

  // Settings
  getSettings: () => ipcRenderer.invoke('settings:get-all'),
  getSetting: (key) => ipcRenderer.invoke('settings:get', key),
  setSetting: (key, value) => ipcRenderer.invoke('settings:set', key, value),
  openSettings: (section) => ipcRenderer.invoke('windows:open-settings', section),
  onSettingsNavigate: (callback) => {
    const handler = (_event, section) => callback(section);
    ipcRenderer.on('settings:navigate', handler);
    return () => ipcRenderer.removeListener('settings:navigate', handler);
  },

  // Preset reminders
  getPresetReminders: () => ipcRenderer.invoke('reminders:preset:get-all'),
  updatePresetReminder: (type, updates) =>
    ipcRenderer.invoke('reminders:preset:update', type, updates),

  // Custom reminders
  getCustomReminders: () => ipcRenderer.invoke('reminders:custom:get-all'),
  createCustomReminder: (payload) =>
    ipcRenderer.invoke('reminders:custom:create', payload),
  updateCustomReminder: (id, updates) =>
    ipcRenderer.invoke('reminders:custom:update', id, updates),
  deleteCustomReminder: (id) =>
    ipcRenderer.invoke('reminders:custom:delete', id),

  // Desktop movement & cursor follow
  startRoaming: () => ipcRenderer.invoke('movement:start-roaming'),
  startFollowing: (durationMs) => ipcRenderer.invoke('movement:start-follow', durationMs),
  stopMovement: () => ipcRenderer.invoke('movement:stop'),
  getScreenInfo: () => ipcRenderer.invoke('movement:screen-info'),
  onFacingChange: (callback) => {
    const handler = (_event, facing) => callback(facing);
    ipcRenderer.on('movement:facing', handler);
    return () => ipcRenderer.removeListener('movement:facing', handler);
  },
  onFollowComplete: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('movement:follow-complete', handler);
    return () => ipcRenderer.removeListener('movement:follow-complete', handler);
  },

  // Context menu & window dragging
  showContextMenu: () => ipcRenderer.invoke('menu:show-context'),
  moveWindowBy: (dx, dy) => ipcRenderer.send('window:move-by', dx, dy),
});
