import { BuildConfig, getBuildConfig } from "./build";

// 检测是否为Electron环境
export function isElectronEnvironment(): boolean {
  return (
    typeof process !== "undefined" &&
    process.versions &&
    process.versions.electron !== undefined
  );
}

// 获取基础路径配置
export function getBasePath(): string {
  if (isElectronEnvironment()) {
    return "http://localhost:3001"; // Electron环境使用本地Express服务器
  }
  return ""; // 浏览器环境使用相对路径
}

export function getClientConfig() {
  if (typeof document !== "undefined") {
    // client side
    return JSON.parse(queryMeta("config") || "{}") as BuildConfig;
  }

  if (typeof process !== "undefined") {
    // server side
    return getBuildConfig();
  }
}

function queryMeta(key: string, defaultValue?: string): string {
  let ret: string;
  if (document) {
    const meta = document.head.querySelector(
      `meta[name='${key}']`,
    ) as HTMLMetaElement;
    ret = meta?.content ?? "";
  } else {
    ret = defaultValue ?? "";
  }

  return ret;
}
