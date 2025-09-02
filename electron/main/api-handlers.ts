import express from 'express';

// 导入所有API路由处理函数
import { handle as handleAlibaba } from '../../app/api/alibaba';
import { handle as handleAnthropic } from '../../app/api/anthropic';
import { handle as handleBaidu } from '../../app/api/baidu';
import { handle as handleByteDance } from '../../app/api/bytedance';
import { handle as handleDeepSeek } from '../../app/api/deepseek';
import { handle as handleGLM } from '../../app/api/glm';
import { handle as handleGoogle } from '../../app/api/google';
import { handle as handleIflytek } from '../../app/api/iflytek';
import { handle as handleMoonshot } from '../../app/api/moonshot';
import { handle as handleOpenAI } from '../../app/api/openai';
import { handle as handleSiliconFlow } from '../../app/api/siliconflow';
import { handle as handleStability } from '../../app/api/stability';
import { handle as handleTencent } from '../../app/api/tencent';
import { handle as handleXAI } from '../../app/api/xai';
import { handle as handleAI302 } from '../../app/api/302ai';

// NextRequest与Express请求的适配器
export class ExpressToNextRequestAdapter {
  private req: express.Request;
  private res: express.Response;

  constructor(req: express.Request, res: express.Response) {
    this.req = req;
    this.res = res;
  }

  // 模拟NextRequest的接口
  get method(): string {
    return this.req.method;
  }

  get nextUrl() {
    return {
      pathname: this.req.path,
      searchParams: new URLSearchParams(this.req.query as any)
    };
  }

  get headers() {
    return new Headers(this.req.headers as any);
  }

  get body() {
    return this.req.body;
  }

  async text(): Promise<string> {
    if (typeof this.req.body === 'string') {
      return this.req.body;
    }
    return JSON.stringify(this.req.body);
  }

  async json(): Promise<any> {
    if (typeof this.req.body === 'object') {
      return this.req.body;
    }
    return JSON.parse(this.req.body || '{}');
  }
}

// 配置所有 API 路由
export function setupApiRoutes(app: express.Application) {
  // Alibaba API
  app.use('/api/alibaba/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleAlibaba(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Alibaba API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Anthropic API
  app.use('/api/anthropic/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleAnthropic(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Anthropic API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Baidu API
  app.use('/api/baidu/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleBaidu(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Baidu API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // ByteDance API
  app.use('/api/bytedance/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleByteDance(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[ByteDance API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // DeepSeek API
  app.use('/api/deepseek/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleDeepSeek(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[DeepSeek API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // ChatGLM API
  app.use('/api/chatglm/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleGLM(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[ChatGLM API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Google API
  app.use('/api/google/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { provider: 'google', path: req.path.split('/').slice(3) };
      
      const response = await handleGoogle(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Google API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Iflytek API
  app.use('/api/iflytek/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleIflytek(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Iflytek API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Moonshot API
  app.use('/api/moonshot/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleMoonshot(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Moonshot API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // OpenAI API
  app.use('/api/openai/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleOpenAI(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[OpenAI API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // SiliconFlow API
  app.use('/api/siliconflow/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleSiliconFlow(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[SiliconFlow API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Stability API
  app.use('/api/stability/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleStability(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Stability API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Tencent API
  app.use('/api/tencent/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleTencent(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[Tencent API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // XAI API
  app.use('/api/xai/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleXAI(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[XAI API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // 302.AI API
  app.use('/api/302ai/*', async (req, res) => {
    try {
      const mockNextRequest = new ExpressToNextRequestAdapter(req, res);
      const mockParams = { path: req.path.split('/').slice(3) };
      
      const response = await handleAI302(mockNextRequest as any, { params: mockParams });
      
      if (response) {
        const body = await response.text();
        res.status(response.status).set(response.headers as any).send(body);
      } else {
        res.status(500).json({ error: 'No response from handler' });
      }
    } catch (error) {
      console.error('[302.AI API Error]:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });
}
