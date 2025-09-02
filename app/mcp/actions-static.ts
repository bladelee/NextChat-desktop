// 静态导出版本的MCP Actions
// 这个文件在静态导出时使用，不包含任何服务器端功能

// 检查 MCP 是否启用 - 静态导出时始终返回false
export async function isMcpEnabled() {
  return false;
}

// 获取客户端状态 - 静态导出时返回空对象
export async function getClientsStatus() {
  return {};
}

// 获取客户端工具 - 静态导出时返回null
export async function getClientTools(clientId: string) {
  return null;
}

// 获取可用客户端数量 - 静态导出时返回0
export async function getAvailableClientsCount() {
  return 0;
}

// 获取所有客户端工具 - 静态导出时返回空数组
export async function getAllTools() {
  return [] as Array<{ clientId: string; tools: any }>;
}

// 执行 MCP 请求 - 静态导出时抛出错误
export async function executeMcpAction(clientId: string, request: any) {
  throw new Error("MCP功能在静态导出版本中不可用");
}

// 初始化 MCP 系统 - 静态导出时无操作
export async function initializeMcpSystem() {
  // 无操作
}

// 添加 MCP 服务器 - 静态导出时无操作
export async function addMcpServer(clientId: string, serverConfig: any) {
  // 无操作
  return { mcpServers: {} };
}

// 移除 MCP 服务器 - 静态导出时无操作
export async function removeMcpServer(clientId: string) {
  // 无操作
  return { mcpServers: {} };
}

// 重启所有客户端 - 静态导出时无操作
export async function restartAllClients() {
  // 无操作
  return { mcpServers: {} };
}

// 暂停 MCP 服务器 - 静态导出时无操作
export async function pauseMcpServer(clientId: string) {
  // 无操作
  return { mcpServers: {} };
}

// 恢复 MCP 服务器 - 静态导出时无操作
export async function resumeMcpServer(clientId: string) {
  // 无操作
}

// 获取 MCP 配置文件 - 静态导出时返回空配置
export async function getMcpConfigFromFile() {
  return { mcpServers: {} };
}

// 初始化单个客户端 - 静态导出时无操作
export async function initializeSingleClient(
  clientId: string,
  serverConfig: any,
) {
  // 无操作
}
