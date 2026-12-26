const path = require('path');
const { BrowserWindow, screen } = require('electron');

const CHARACTER_WINDOW_WIDTH = 220;
const CHARACTER_WINDOW_HEIGHT = 220;

function createCharacterWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  const win = new BrowserWindow({
    width: CHARACTER_WINDOW_WIDTH,
    height: CHARACTER_WINDOW_HEIGHT,
    x: width - CHARACTER_WINDOW_WIDTH - 40,
    y: height - CHARACTER_WINDOW_HEIGHT - 20,
    title: '',
    transparent: true,
    frame: false,
    thickFrame: false,
    autoHideMenuBar: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.setMenuBarVisibility(false);
  win.on('page-title-updated', (event) => {
    event.preventDefault();
  });

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, '..', '..', 'dist', 'index.html'));
  }

  return win;
}

module.exports = { createCharacterWindow };
