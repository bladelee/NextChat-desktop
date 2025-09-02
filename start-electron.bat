@echo off
echo 🚀 启动 NextChat Electron 应用...

REM 检查是否已安装依赖
if not exist "node_modules" (
    echo 📦 安装依赖...
    npm install
)

REM 检查是否已安装Electron依赖
if not exist "node_modules\electron" (
    echo ⚡ 安装Electron依赖...
    npm install --save-dev electron electron-builder wait-on concurrently
)

REM 启动Electron开发模式
echo 🔥 启动Electron开发模式...
npm run electron:dev

pause
