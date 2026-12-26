const path = require('path');
const { app, BrowserWindow, Menu, Tray, nativeImage, ipcMain } = require('electron');
const { createCharacterWindow } = require('./windows/characterWindow');
const { createSettingsWindow } = require('./windows/settingsWindow');
const { initDatabase, closeDatabase } = require('./database/database');
const settingsService = require('./services/settingsService');
const reminderService = require('./services/reminderService');
const appStateService = require('./services/appStateService');
const { createMovementService } = require('./services/movementService');
const { createReminderManager, computeNextRunAt } = require('./services/reminderManager');

let characterWindow = null;
let tray = null;
const movementService = createMovementService(() => characterWindow);
const reminderManager = createReminderManager();

function notifyFacing(facing) {
  if (characterWindow && !characterWindow.isDestroyed()) {
    characterWindow.webContents.send('movement:facing', facing);
  }
}

function broadcastState(state) {
  if (tray) {
    tray.setContextMenu(buildContextMenu());
  }
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) {
      win.webContents.send('state:changed', state);
    }
  }
}

function toggleCatPaused() {
  const current = appStateService.getState();
  const next = appStateService.setCatPaused(!current.catPaused);
  if (next.catPaused) {
    movementService.stop();
  }
  broadcastState(next);
  return next;
}

function toggleCatVisible() {
  const current = appStateService.getState();
  const next = appStateService.setCatVisible(!current.catVisible);
  if (characterWindow && !characterWindow.isDestroyed()) {
    if (next.catVisible) {
      characterWindow.show();
    } else {
      movementService.stop();
      characterWindow.hide();
    }
  }
  broadcastState(next);
  return next;
}

function buildContextMenu() {
  const state = appStateService.getState();
  return Menu.buildFromTemplate([
    {
      label: 'Open Settings',
      click: () => createSettingsWindow('overview'),
    },
    {
      label: 'Manage Reminders',
      click: () => createSettingsWindow('reminders'),
    },
    { type: 'separator' },
    {
      label: state.catPaused ? 'Resume Cat' : 'Pause Cat',
      click: () => toggleCatPaused(),
    },
    {
      label: state.catVisible ? 'Hide Cat' : 'Show Cat',
      click: () => toggleCatVisible(),
    },
    { type: 'separator' },
    {
      label: 'Exit Attack',
      click: () => app.quit(),
    },
  ]);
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
    const next = appStateService.setCatVisible(visible);
    if (characterWindow && !characterWindow.isDestroyed()) {
      if (visible) characterWindow.show();
      else {
        movementService.stop();
        characterWindow.hide();
      }
    }
    broadcastState(next);
    return next;
  });
  ipcMain.handle('state:set-paused', (_event, paused) => {
    if (typeof paused !== 'boolean') {
      throw new Error('paused must be a boolean.');
    }
    if (paused) movementService.stop();
    const next = appStateService.setCatPaused(paused);
    broadcastState(next);
    return next;
  });

  // Settings & windows
  ipcMain.handle('settings:get-all', () => settingsService.getAllSettings());
  ipcMain.handle('settings:get', (_event, key) => settingsService.getSetting(key));
  ipcMain.handle('settings:set', (_event, key, value) =>
    settingsService.setSetting(key, value)
  );
  ipcMain.handle('windows:open-settings', (_event, section = 'overview') => {
    createSettingsWindow(section);
    return { opened: true, section };
  });

  // Preset reminders
  ipcMain.handle('reminders:preset:get-all', () =>
    reminderService.getPresetReminders()
  );
  ipcMain.handle('reminders:preset:update', (_event, type, updates = {}) => {
    const nextUpdates = { ...updates };
    if (nextUpdates.enabled === true || nextUpdates.enabled === 1) {
      const interval = nextUpdates.interval_minutes || 60;
      if (nextUpdates.next_run_at === undefined) {
        nextUpdates.next_run_at = computeNextRunAt(interval);
      }
    } else if (nextUpdates.enabled === false || nextUpdates.enabled === 0) {
      nextUpdates.next_run_at = null;
    }
    const updated = reminderService.updatePresetReminder(type, nextUpdates);
    reminderManager.refresh();
    return updated;
  });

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

  // Desktop movement & cursor follow
  ipcMain.handle('movement:start-roaming', () =>
    movementService.startRoaming({ onDirection: notifyFacing })
  );
  ipcMain.handle('movement:start-follow', (_event, durationMs) =>
    movementService.startFollowing({
      durationMs,
      onDirection: notifyFacing,
      onComplete: () => {
        if (characterWindow && !characterWindow.isDestroyed()) {
          characterWindow.webContents.send('movement:follow-complete');
        }
      },
    })
  );
  ipcMain.handle('movement:stop', () => {
    movementService.stop();
    return { stopped: true };
  });
  ipcMain.handle('movement:screen-info', () => movementService.getScreenInfo());

  // Context menu & window drag
  ipcMain.handle('menu:show-context', (event) => {
    const win = BrowserWindow.fromWebContents(event.sender) || characterWindow;
    if (win && !win.isDestroyed()) {
      buildContextMenu().popup({ window: win });
    }
    return { shown: true };
  });

  ipcMain.on('window:move-by', (_event, dx, dy) => {
    if (typeof dx === 'number' && typeof dy === 'number') {
      movementService.moveBy(dx, dy);
    }
  });
}

function createAppTray() {
  try {
    const iconPath = path.join(__dirname, '..', 'src', 'assets', 'sprites', 'idle', 'south.png');
    const icon = nativeImage.createFromPath(iconPath);
    if (icon.isEmpty()) return;
    tray = new Tray(icon.resize({ width: 16, height: 16 }));
    tray.setToolTip('Attack Companion');
    tray.setContextMenu(buildContextMenu());
    tray.on('click', () => {
      if (tray) tray.setContextMenu(buildContextMenu());
      createSettingsWindow('overview');
    });
    tray.on('right-click', () => {
      if (tray) tray.popUpContextMenu(buildContextMenu());
    });
  } catch {
    // Non-fatal if tray cannot be created
  }
}

app.whenReady().then(async () => {
  await initDatabase(app.getPath('userData'));
  const initialState = appStateService.hydrateFromDatabase();
  registerIpcHandlers();
  reminderManager.start();
  characterWindow = createCharacterWindow();
  if (!initialState.catVisible) {
    characterWindow.hide();
  }
  createAppTray();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      characterWindow = createCharacterWindow();
    }
  });
});

app.on('before-quit', () => {
  if (tray) {
    tray.destroy();
    tray = null;
  }
  reminderManager.stop();
  movementService.stop();
  closeDatabase();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
