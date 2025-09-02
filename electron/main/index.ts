import { app, BrowserWindow, Menu, shell, ipcMain } from 'electron';
import * as path from 'path';
import * as os from 'os';
import { startServer, stopServer } from './server';
import { loadEnvironmentVariables, validateRequiredConfig } from './env';

const isDev = process.env.NODE_ENV === 'development';

// 保持对窗口对象的全局引用
let mainWindow: BrowserWindow | null = null;

async function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../public/icon.png'),
    show: false,
    titleBarStyle: 'default'
  });

  // 当窗口准备好显示时显示
  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  // 添加页面加载错误处理
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('[Electron] Page load failed:', {
      errorCode,
      errorDescription,
      validatedURL
    });
  });

  // 添加控制台消息监听
  mainWindow.webContents.on('console-message', (event, level, message, line, sourceId) => {
    if (level === 3) { // error level
      console.error('[Renderer Console Error]:', message, 'at', sourceId, ':', line);
    }
  });

  // 加载应用
  if (isDev) {
    // 开发环境：加载本地开发服务器
    mainWindow.loadURL('http://localhost:3000');
    // 打开开发者工具
    mainWindow.webContents.openDevTools();
  } else {
    // 生产环境：加载打包后的文件
    const indexPath = path.join(__dirname, '../out/index.html');
    console.log('[Electron] Loading production build from:', indexPath);
    
    try {
      await mainWindow.loadFile(indexPath);
      console.log('[Electron] Production build loaded successfully');
    } catch (error) {
      console.error('[Electron] Failed to load production build:', error);
      // 尝试加载备用路径
      const altPath = path.join(__dirname, '../out/index.html');
      console.log('[Electron] Trying alternative path:', altPath);
      try {
        await mainWindow.loadFile(altPath);
      } catch (altError) {
        console.error('[Electron] Alternative path also failed:', altError);
      }
    }
  }

  // 当窗口被关闭时发出
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // 处理外部链接
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

// 启动Express服务器
async function startExpressServer() {
  try {
    await startServer(3001);
    console.log('[Electron] Express server started successfully');
  } catch (error) {
    console.error('[Electron] Failed to start Express server:', error);
  }
}

// 设置IPC处理器
function setupIpcHandlers() {
  // 获取应用信息
  ipcMain.handle('get-app-info', () => {
    return {
      name: app.getName(),
      version: app.getVersion(),
      isDev: isDev,
      platform: process.platform,
      arch: process.arch
    };
  });

  // 获取系统信息
  ipcMain.handle('get-system-info', () => {
    return {
      platform: os.platform(),
      release: os.release(),
      arch: os.arch(),
      totalMemory: os.totalmem(),
      freeMemory: os.freemem(),
      cpus: os.cpus().length,
      hostname: os.hostname(),
      userInfo: os.userInfo()
    };
  });
}

// 当Electron完成初始化并准备创建浏览器窗口时调用此方法
app.whenReady().then(async () => {
  // 加载环境变量
  loadEnvironmentVariables();
  
  // 验证配置
  if (!validateRequiredConfig()) {
    console.warn('[Electron] Some required configuration is missing, but continuing...');
  }
  
  // 设置IPC处理器
  setupIpcHandlers();
  
  // 启动Express服务器
  await startExpressServer();
  
  // 创建窗口
  await createWindow();
  
  // 设置应用菜单
  setApplicationMenu();
});

// 当所有窗口都被关闭了，退出。
app.on('window-all-closed', () => {
  // 在 macOS 上，除非用户用 Cmd + Q 确定地退出，
  // 否则绝大部分应用及其菜单栏会保持激活。
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // 在macOS上，当单击dock图标并且没有其他窗口打开时，
  // 通常在应用程序中重新创建一个窗口。
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// 应用退出时停止Express服务器
app.on('before-quit', () => {
  stopServer();
});

// 设置应用菜单
function setApplicationMenu() {
  const template: any[] = [
    {
      label: '文件',
      submenu: [
        {
          label: '新建聊天',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.send('new-chat');
            }
          }
        },
        {
          label: '设置',
          accelerator: 'CmdOrCtrl+,',
          click: () => {
            if (mainWindow) {
              mainWindow.webContents.send('open-settings');
            }
          }
        },
        { type: 'separator' },
        {
          label: '退出',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: '编辑',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' }
      ]
    },
    {
      label: '视图',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: '窗口',
      submenu: [
        { role: 'minimize' },
        { role: 'close' }
      ]
    }
  ];

  if (process.platform === 'darwin') {
    template.unshift({
      label: app.getName(),
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideothers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    });
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}
