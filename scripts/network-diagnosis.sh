#!/bin/bash

echo "🔍 网络连接诊断工具"
echo "=================="

echo ""
echo "1. 检查基本网络连接..."
ping -c 3 8.8.8.8 > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ 基本网络连接正常"
else
    echo "❌ 基本网络连接失败"
fi

echo ""
echo "2. 检查 DNS 解析..."
nslookup github.com > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ GitHub DNS 解析正常"
else
    echo "❌ GitHub DNS 解析失败"
fi

echo ""
echo "3. 检查 GitHub 连接..."
curl -s --connect-timeout 10 https://github.com > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ GitHub HTTPS 连接正常"
else
    echo "❌ GitHub HTTPS 连接失败"
fi

echo ""
echo "4. 检查 npm 镜像源..."
npm config get registry

echo ""
echo "5. 检查代理设置..."
echo "HTTP 代理: $(npm config get proxy)"
echo "HTTPS 代理: $(npm config get https-proxy)"

echo ""
echo "6. 检查环境变量..."
echo "HTTP_PROXY: $HTTP_PROXY"
echo "HTTPS_PROXY: $HTTPS_PROXY"

echo ""
echo "7. 测试 npm 下载..."
echo "尝试下载一个小包来测试连接..."
npm install --dry-run lodash > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ npm 下载测试成功"
else
    echo "❌ npm 下载测试失败"
fi

echo ""
echo "🔧 建议的解决方案："
echo "1. 如果基本网络连接失败，检查网络设置"
echo "2. 如果 DNS 解析失败，尝试更换 DNS 服务器"
echo "3. 如果 GitHub 连接失败，可能需要配置代理"
echo "4. 如果 npm 下载失败，尝试更换镜像源或配置代理"
echo ""
echo "常用命令："
echo "- 更换镜像源: npm config set registry https://registry.npmmirror.com"
echo "- 设置代理: npm config set proxy http://your-proxy:port"
echo "- 清除缓存: npm cache clean --force"
