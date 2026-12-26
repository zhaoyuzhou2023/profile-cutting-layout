const { app, BrowserWindow, dialog, session, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const APP_ID = 'cn.workbuddy.profilecut';
app.setAppUserModelId(APP_ID);

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const w = BrowserWindow.getAllWindows()[0];
    if (w) {
      if (w.isMinimized()) w.restore();
      w.focus();
    }
  });
}

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: '型材下料排料工具',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    backgroundColor: '#eef1f6',
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.loadFile(path.join(__dirname, 'app', 'index.html'));

  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) event.preventDefault();
  });

  mainWindow.on('closed', () => { mainWindow = null; });
}

function setupDownloads() {
  session.defaultSession.on('will-download', (event, item) => {
    const suggested = path.join(app.getPath('downloads'), item.getFilename());
    const result = dialog.showSaveDialogSync(mainWindow, {
      title: '保存文件',
      defaultPath: suggested,
      filters: [
        { name: '所有导出文件', extensions: ['csv', 'dxf', 'zip', 'xlsx', 'xls'] },
        { name: 'CSV 表格', extensions: ['csv'] },
        { name: 'DXF 图纸', extensions: ['dxf'] },
        { name: 'ZIP 压缩包', extensions: ['zip'] }
      ]
    });
    if (!result) {
      item.cancel();
      return;
    }
    item.setSavePath(result);
  });
}

app.whenReady().then(() => {
  setupDownloads();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
