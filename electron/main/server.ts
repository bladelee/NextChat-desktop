import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { Server } from 'http';

// 创建Express应用
const app = express();
let server: Server | null = null;

// 配置中间件
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

// 代理所有 /api 请求到 Next.js 开发服务器
app.use('/api', async (req, res) => {
  try {
    const targetUrl = `http://localhost:3000${req.url}`;
    console.log(`[Express Server] Proxying ${req.method} ${req.url} to ${targetUrl}`);
    
    // 使用内置的 http 模块进行代理
    const http = require('http');
    const url = require('url');
    
    const parsedUrl = url.parse(targetUrl);
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port,
      path: parsedUrl.path,
      method: req.method,
      headers: req.headers
    };
    
    const proxyReq = http.request(options, (proxyRes: any) => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res);
    });
    
    proxyReq.on('error', (error: any) => {
      console.error('[Express Server] Proxy error:', error);
      res.status(500).json({ 
        error: 'Failed to proxy request to Next.js dev server',
        suggestion: 'Make sure Next.js development server is running on port 3000'
      });
    });
    
    if (req.body && req.method !== 'GET') {
      proxyReq.write(JSON.stringify(req.body));
    }
    
    proxyReq.end();
  } catch (error) {
    console.error('[Express Server] Proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'All API requests are proxied to Next.js dev server'
  });
});

// 启动服务器
export function startServer(port: number = 3001): Promise<Server> {
  return new Promise((resolve, reject) => {
    try {
      server = app.listen(port, () => {
        console.log(`[Express Server] Server is running on port ${port}`);
        resolve(server!);
      });

      server.on('error', (error: any) => {
        if (error.code === 'EADDRINUSE') {
          console.log(`[Express Server] Port ${port} is busy, trying ${port + 1}`);
          startServer(port + 1).then(resolve).catch(reject);
        } else {
          reject(error);
        }
      });
    } catch (error) {
      reject(error);
    }
  });
}

// 停止服务器
export function stopServer(): void {
  if (server) {
    server.close();
    server = null;
    console.log('[Express Server] Server stopped');
  }
}

// 获取服务器实例
export function getServer(): Server | null {
  return server;
}
