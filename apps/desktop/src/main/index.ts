import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import os from 'os'

// --- Hardware Telemetry Helper ---
let previousCpuInfo = os.cpus()
function getCpuUsage(): number {
  const currentCpuInfo = os.cpus()
  let idle = 0,
    total = 0

  for (let i = 0, len = currentCpuInfo.length; i < len; i++) {
    const cpu = currentCpuInfo[i]
    const prevCpu = previousCpuInfo[i]
    for (const type in cpu.times) {
      total +=
        cpu.times[type as keyof typeof cpu.times] - prevCpu.times[type as keyof typeof cpu.times]
    }
    idle += cpu.times.idle - prevCpu.times.idle
  }

  previousCpuInfo = currentCpuInfo
  return total > 0 ? Math.round(100 - (100 * idle) / total) : 0
}

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    frame: false,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.mjs'),
      sandbox: false
    }
  })

  // Window State Syncing
  mainWindow.on('maximize', () => {
    mainWindow.webContents.send('window-state', true)
  })

  mainWindow.on('unmaximize', () => {
    mainWindow.webContents.send('window-state', false)
  })

  // IPC Window Controls
  ipcMain.on('minimize-app', () => mainWindow.minimize())

  ipcMain.on('maximize-app', () => {
    if (mainWindow.isMaximized()) mainWindow.unmaximize()
    else mainWindow.maximize()
  })

  ipcMain.on('quit-app', () => {
    mainWindow.destroy()
    setTimeout(() => app.exit(0), 100)
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler(details => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// System Hardware Stats Handler
ipcMain.handle('get-sys-stats', () => {
  const totalMem = os.totalmem()
  const freeMem = os.freemem()
  const usedMem = totalMem - freeMem

  return {
    cpu: getCpuUsage(),
    memoryUsed: (usedMem / 1024 / 1024 / 1024).toFixed(1),
    memoryTotal: (totalMem / 1024 / 1024 / 1024).toFixed(1),
    platform: os.platform(),
    uptime: os.uptime()
  }
})

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.exit(0)
  }
})
