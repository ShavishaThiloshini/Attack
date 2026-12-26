const path = require('path');
const { BrowserWindow } = require('electron');

let settingsWindow = null;

function createSettingsWindow(section = 'overview') {
  if (settingsWindow && !settingsWindow.isDestroyed()) {
    settingsWindow.show();
    settingsWindow.focus();
    settingsWindow.webContents.send('settings:navigate', section);
    return settingsWindow;
  }

  settingsWindow = new BrowserWindow({
    width: 820,
    height: 600,
    minWidth: 680,
    minHeight: 480,
    title: 'Project Attack — Settings',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  const query = `?view=settings&section=${encodeURIComponent(section)}`;
  if (process.env.NODE_ENV === 'development') {
    settingsWindow.loadURL(`http://localhost:5173/${query}`);
  } else {
    settingsWindow.loadFile(path.join(__dirname, '..', '..', 'dist', 'index.html'), {
      query: { view: 'settings', section },
    });
  }

  settingsWindow.on('closed', () => {
    settingsWindow = null;
  });

  return settingsWindow;
}

function getSettingsWindow() {
  return settingsWindow;
}

module.exports = { createSettingsWindow, getSettingsWindow };
