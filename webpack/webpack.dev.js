const { merge } = require('webpack-merge');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const getCommonConfig = require('./webpack.common');

/**
 * 开发环境配置
 * - React Fast Refresh (HMR)
 * - eval-cheap-module-source-map (快速 source map)
 * - devServer with historyApiFallback (SPA 路由)
 * - API 代理 — 解决开发环境跨域问题
 */
module.exports = merge(getCommonConfig('development'), {
  mode: 'development',

  devtool: 'eval-cheap-module-source-map',

  devServer: {
    port: 3000,
    hot: true,
    open: false,
    historyApiFallback: true,
    client: {
      overlay: { errors: true, warnings: false },
    },

    /**
     * 开发代理 — 将 /api 请求转发到后端服务，解决跨域
     *
     * 示例: fetch('/api/users') → http://localhost:8080/api/users
     *
     * 多后端场景可扩展:
     *   '/api':        → http://localhost:8080    (业务 API)
     *   '/auth':       → http://localhost:8081    (认证服务)
     */
    proxy: [
      {
        context: ['/api'],
        target: process.env.PROXY_TARGET || 'http://localhost:8080',
        changeOrigin: true,
        /** 本地调试时输出代理日志 */
        logLevel: 'debug',
        /** WebSocket 支持 (如 HMR、Socket.IO) */
        ws: true,
      },
    ],
  },

  plugins: [
    /** React Fast Refresh — 保持组件状态的热更新 */
    new ReactRefreshWebpackPlugin(),
  ],
});
