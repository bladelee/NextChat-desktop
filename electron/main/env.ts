import * as path from 'path';
import * as fs from 'fs';
import { app } from 'electron';

// 加载环境变量配置
export function loadEnvironmentVariables() {
  try {
    // 获取应用根目录
    const appPath = app.getAppPath();
    
    // 尝试加载.env文件
    const envPath = path.join(appPath, '.env');
    
    if (fs.existsSync(envPath)) {
      console.log('[Environment] Loading .env file from:', envPath);
      
      const envContent = fs.readFileSync(envPath, 'utf8');
      const envLines = envContent.split('\n');
      
      for (const line of envLines) {
        const trimmedLine = line.trim();
        
        // 跳过注释和空行
        if (trimmedLine.startsWith('#') || trimmedLine === '') {
          continue;
        }
        
        // 解析环境变量
        const equalIndex = trimmedLine.indexOf('=');
        if (equalIndex > 0) {
          const key = trimmedLine.substring(0, equalIndex).trim();
          const value = trimmedLine.substring(equalIndex + 1).trim();
          
          // 移除引号
          const cleanValue = value.replace(/^["']|["']$/g, '');
          
          // 设置环境变量
          if (!process.env[key]) {
            process.env[key] = cleanValue;
            console.log(`[Environment] Set ${key}=${cleanValue}`);
          }
        }
      }
    } else {
      console.log('[Environment] No .env file found at:', envPath);
    }
    
    // 设置默认的Electron环境变量
    if (!process.env.BUILD_MODE) {
      process.env.BUILD_MODE = 'export';
    }
    
    if (!process.env.BUILD_APP) {
      process.env.BUILD_APP = '1';
    }
    
    console.log('[Environment] Environment variables loaded successfully');
    console.log('[Environment] BUILD_MODE:', process.env.BUILD_MODE);
    console.log('[Environment] BUILD_APP:', process.env.BUILD_APP);
    
  } catch (error) {
    console.error('[Environment] Error loading environment variables:', error);
  }
}

// 获取配置值
export function getConfigValue(key: string, defaultValue?: string): string | undefined {
  return process.env[key] || defaultValue;
}

// 验证必要的配置
export function validateRequiredConfig(): boolean {
  const requiredKeys = [
    'BUILD_MODE',
    'BUILD_APP'
  ];
  
  const missingKeys = requiredKeys.filter(key => !process.env[key]);
  
  if (missingKeys.length > 0) {
    console.warn('[Environment] Missing required environment variables:', missingKeys);
    return false;
  }
  
  return true;
}
