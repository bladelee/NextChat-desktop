import webpack from "webpack";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    forceSwcTransforms: true,
  },
  // 禁用所有动态功能
  dynamicParams: false,
  // 禁用服务器端功能
  serverComponents: false,
  // 强制客户端渲染
  runtime: 'edge',
  // 设置环境变量
  env: {
    BUILD_MODE: 'export',
    ENABLE_MCP: 'false',
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    // 强制单文件打包
    config.plugins.push(
      new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 1 }),
    );

    // 添加环境变量定义
    config.plugins.push(
      new webpack.DefinePlugin({
        'process.env.BUILD_MODE': JSON.stringify('export'),
        'process.env.ENABLE_MCP': JSON.stringify('false'),
      })
    );

    config.resolve.fallback = {
      child_process: false,
      fs: false,
      net: false,
      tls: false,
      // 禁用Node.js特定模块
      path: false,
      os: false,
      crypto: false,
      stream: false,
      buffer: false,
      util: false,
    };

    return config;
  },
  // 生成静态页面参数
  generateStaticParams: async () => {
    return [
      { slug: 'home' },
      { slug: 'about' }
    ];
  },
};

export default nextConfig;





