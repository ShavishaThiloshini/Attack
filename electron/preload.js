const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('attackAPI', {
  getAppInfo: () => ipcRenderer.invoke('app:get-info'),
  ping: () => ipcRenderer.invoke('app:ping'),

  // App state
  getState: () => ipcRenderer.invoke('state:get'),
  setCatVisible: (visible) => ipcRenderer.invoke('state:set-visible', visible),
  setCatPaused: (paused) => ipcRenderer.invoke('state:set-paused', paused),

  // Settings
  getSettings: () => ipcRenderer.invoke('settings:get-all'),
  getSetting: (key) => ipcRenderer.invoke('settings:get', key),
  setSetting: (key, value) => ipcRenderer.invoke('settings:set', key, value),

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

  // Desktop movement
  startRoaming: () => ipcRenderer.invoke('movement:start-roaming'),
  stopMovement: () => ipcRenderer.invoke('movement:stop'),
  getScreenInfo: () => ipcRenderer.invoke('movement:screen-info'),
  onFacingChange: (callback) => {
    const handler = (_event, facing) => callback(facing);
    ipcRenderer.on('movement:facing', handler);
    return () => ipcRenderer.removeListener('movement:facing', handler);
  },
});
