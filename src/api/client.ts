import axios from 'axios';
import type { AxiosError } from 'axios';

/**
 * axios 实例 — 集中管理 HTTP 请求配置
 *
 * 特性:
 * - baseURL 从环境变量自动注入
 * - 10s 超时
 * - 请求/响应拦截器（日志、错误处理、token 注入等）
 * - 泛型 get/post 方法保持类型推断
 */
export const apiClient = axios.create({
  baseURL: process.env.API_BASE_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

/** 请求拦截器 — 可在此注入 token 等认证信息 */
apiClient.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

/** 响应拦截器 — 统一处理错误 */
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      console.error(`[API] ${error.response.status} — ${error.config?.url}`);
    } else if (error.request) {
      console.error('[API] Network Error — no response received');
    }
    return Promise.reject(error);
  },
);
