const { app, BrowserWindow, ipcMain } = require('electron');
const { createCharacterWindow } = require('./windows/characterWindow');

let characterWindow = null;

function registerIpcHandlers() {
  ipcMain.handle('app:get-info', () => ({
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform,
    electronVersion: process.versions.electron,
  }));

  ipcMain.handle('app:ping', () => 'pong');
}

app.whenReady().then(() => {
  registerIpcHandlers();
  characterWindow = createCharacterWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      characterWindow = createCharacterWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
