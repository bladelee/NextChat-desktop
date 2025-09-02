#!/bin/bash

echo "🚀 快速修复 npm 网络问题"
echo "========================"

echo ""
echo "1. 清除 npm 缓存..."
npm cache clean --force
echo "✅ 缓存已清除"

echo ""
echo "2. 设置淘宝镜像源..."
npm config set registry https://registry.npmmirror.com
echo "✅ 镜像源已设置为淘宝镜像"

echo ""
echo "3. 清除代理设置（如果有的话）..."
npm config delete proxy
npm config delete https-proxy
echo "✅ 代理设置已清除"

echo ""
echo "4. 测试连接..."
echo "尝试安装一个小包来测试..."
npm install --dry-run lodash > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ 网络连接正常，可以继续安装"
    echo ""
    echo "现在可以尝试安装 Electron 依赖："
    echo "npm install --save-dev electron electron-builder wait-on concurrently"
else
    echo "❌ 网络连接仍有问题"
    echo ""
    echo "建议尝试以下方案："
    echo "1. 检查网络设置"
    echo "2. 配置代理服务器"
    echo "3. 使用 VPN"
    echo "4. 联系网络管理员"
fi

echo ""
echo "当前 npm 配置："
npm config list
