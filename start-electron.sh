#!/bin/bash

echo "🚀 启动 NextChat Electron 应用..."

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 检查是否已安装Electron依赖
if [ ! -d "node_modules/electron" ]; then
    echo "⚡ 安装Electron依赖..."
    npm install --save-dev electron electron-builder wait-on concurrently
fi

# 启动Electron开发模式
echo "🔥 启动Electron开发模式..."
npm run electron:dev
