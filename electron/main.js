const { app, BrowserWindow, ipcMain } = require('electron');
const { createCharacterWindow } = require('./windows/characterWindow');
const { initDatabase, closeDatabase } = require('./database/database');
const settingsService = require('./services/settingsService');
const reminderService = require('./services/reminderService');
const appStateService = require('./services/appStateService');
const { createMovementService } = require('./services/movementService');

let characterWindow = null;
const movementService = createMovementService(() => characterWindow);

function notifyFacing(facing) {
  if (characterWindow && !characterWindow.isDestroyed()) {
    characterWindow.webContents.send('movement:facing', facing);
  }
}

function registerIpcHandlers() {
  ipcMain.handle('app:get-info', () => ({
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform,
    electronVersion: process.versions.electron,
  }));

  ipcMain.handle('app:ping', () => 'pong');

  // App state
  ipcMain.handle('state:get', () => appStateService.getState());
  ipcMain.handle('state:set-visible', (_event, visible) => {
    if (typeof visible !== 'boolean') {
      throw new Error('visible must be a boolean.');
    }
    return appStateService.setCatVisible(visible);
  });
  ipcMain.handle('state:set-paused', (_event, paused) => {
    if (typeof paused !== 'boolean') {
      throw new Error('paused must be a boolean.');
    }
    if (paused) movementService.stop();
    return appStateService.setCatPaused(paused);
  });

  // Settings
  ipcMain.handle('settings:get-all', () => settingsService.getAllSettings());
  ipcMain.handle('settings:get', (_event, key) => settingsService.getSetting(key));
  ipcMain.handle('settings:set', (_event, key, value) =>
    settingsService.setSetting(key, value)
  );

  // Preset reminders
  ipcMain.handle('reminders:preset:get-all', () =>
    reminderService.getPresetReminders()
  );
  ipcMain.handle('reminders:preset:update', (_event, type, updates) =>
    reminderService.updatePresetReminder(type, updates)
  );

  // Custom reminders
  ipcMain.handle('reminders:custom:get-all', () =>
    reminderService.getCustomReminders()
  );
  ipcMain.handle('reminders:custom:create', (_event, payload) =>
    reminderService.createCustomReminder(payload)
  );
  ipcMain.handle('reminders:custom:update', (_event, id, updates) =>
    reminderService.updateCustomReminder(id, updates)
  );
  ipcMain.handle('reminders:custom:delete', (_event, id) =>
    reminderService.deleteCustomReminder(id)
  );

  // Desktop movement
  ipcMain.handle('movement:start-roaming', () =>
    movementService.startRoaming({ onDirection: notifyFacing })
  );
  ipcMain.handle('movement:stop', () => {
    movementService.stop();
    return { stopped: true };
  });
  ipcMain.handle('movement:screen-info', () => movementService.getScreenInfo());
}

app.whenReady().then(async () => {
  await initDatabase(app.getPath('userData'));
  appStateService.hydrateFromDatabase();
  registerIpcHandlers();
  characterWindow = createCharacterWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      characterWindow = createCharacterWindow();
    }
  });
});

app.on('before-quit', () => {
  movementService.stop();
  closeDatabase();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
