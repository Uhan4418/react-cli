import { useQuery } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import type { AxiosRequestConfig } from 'axios';
import { apiClient } from '@/api/client';

/**
 * useAxiosQuery — 默认异步请求 Hook (axios + React Query)
 *
 * 适用场景:
 * - 项目中大部分 CRUD 接口
 * - 需要拦截器（token 注入、统一错误处理）
 * - 需要超时控制、上传/下载进度
 *
 * @example
 *   const { data, isLoading } = useAxiosQuery<User[]>({
 *     queryKey: ['users'],
 *     url: '/users',
 *   });
 */
export function useAxiosQuery<TData = unknown>(options: {
  queryKey: string[];
  url: string;
  config?: AxiosRequestConfig;
  staleTime?: number;
  enabled?: boolean;
}): UseQueryResult<TData, Error> {
  const { queryKey, url, config, ...queryOptions } = options;

  return useQuery<TData, Error>({
    queryKey,
    queryFn: async () => {
      const response = await apiClient.get<TData>(url, config);
      return response.data;
    },
    ...queryOptions,
  });
}
