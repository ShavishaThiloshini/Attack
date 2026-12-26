const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('attackAPI', {
  getAppInfo: () => ipcRenderer.invoke('app:get-info'),
  ping: () => ipcRenderer.invoke('app:ping'),
});
