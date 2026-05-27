import { useQuery } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';

/**
 * useFetchQuery — 轻量异步请求 Hook (fetch + React Query)
 *
 * 适用场景:
 * - Service Worker 缓存策略（Cache API 与 fetch 原生兼容）
 * - Streaming 响应（ReadableStream）
 * - 对包体积极度敏感的模块
 * - 无需拦截器/超时的简单 GET 请求
 *
 * @example
 *   const { data, isLoading } = useFetchQuery<Todo>({
 *     queryKey: ['todo', '1'],
 *     url: 'https://jsonplaceholder.typicode.com/todos/1',
 *   });
 */
export function useFetchQuery<TData = unknown>(options: {
  queryKey: string[];
  url: string;
  init?: RequestInit;
  staleTime?: number;
  enabled?: boolean;
}): UseQueryResult<TData, Error> {
  const { queryKey, url, init, ...queryOptions } = options;

  return useQuery<TData, Error>({
    queryKey,
    queryFn: async () => {
      const res = await fetch(url, init);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      return res.json() as Promise<TData>;
    },
    ...queryOptions,
  });
}
