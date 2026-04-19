// ── TASKFLOW ELECTRON MAIN ──
// Wraps the web app as a native Windows/Mac/Linux desktop app

const { app, BrowserWindow, nativeTheme, Menu, shell } = require('electron');
const path = require('path');

// Force dark mode
nativeTheme.themeSource = 'dark';

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 430,
    height: 900,
    minWidth: 380,
    minHeight: 700,
    title: 'TaskFlow',
    backgroundColor: '#0a0a0f',
    icon: path.join(__dirname, '../icons/logo.svg'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true,
    },
    // Frameless modern look (optional — comment out if you prefer native titlebar)
    // frame: false,
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#0a0a0f',
      symbolColor: '#7c6cfc',
      height: 36
    }
  });

  // Load the app
  mainWindow.loadFile(path.join(__dirname, '../index.html'));

  // Remove default menu (cleaner app feel)
  Menu.setApplicationMenu(null);

  // Open DevTools in development
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
