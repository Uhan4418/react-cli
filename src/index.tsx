/// <reference types="react-dom/experimental" />

/**
 * 应用入口 — React 18 createRoot API
 *
 * 初始化顺序:
 * 1. 加载全局样式 (Tailwind + 自定义 SCSS)
 * 2. 挂载 React 根组件到 #root
 * 3. StrictMode: 仅在开发环境执行，用于检测潜在问题（双重渲染、废弃 API 等）
 * 4. BrowserRouter: 提供客户端路由能力
 */
import '@/styles/globals.scss';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { routerFuture } from '@/routes/future';
import { App } from './App';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Failed to find the root element — check public/index.html for <div id="root">');
}

const root = createRoot(container);
root.render(
  <StrictMode>
    <BrowserRouter future={routerFuture}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
