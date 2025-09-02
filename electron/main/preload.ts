import { contextBridge, ipcRenderer } from 'electron';

// 暴露受保护的API给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 新建聊天
  newChat: () => ipcRenderer.send('new-chat'),
  
  // 打开设置
  openSettings: () => ipcRenderer.send('open-settings'),
  
  // 获取应用信息
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
  
  // 获取系统信息
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
  
  // 监听主进程消息
  onNewChat: (callback: () => void) => ipcRenderer.on('new-chat', callback),
  onOpenSettings: (callback: () => void) => ipcRenderer.on('open-settings', callback),
  
  // 移除监听器
  removeAllListeners: (channel: string) => ipcRenderer.removeAllListeners(channel)
});

// 在window对象加载完成后，通知主进程
window.addEventListener('DOMContentLoaded', () => {
  console.log('NextChat Electron App Loaded');
});

// 类型声明
declare global {
  interface Window {
    electronAPI: {
      newChat: () => void;
      openSettings: () => void;
      getAppInfo: () => Promise<any>;
      getSystemInfo: () => Promise<any>;
      onNewChat: (callback: () => void) => void;
      onOpenSettings: (callback: () => void) => void;
      removeAllListeners: (channel: string) => void;
    };
  }
}
