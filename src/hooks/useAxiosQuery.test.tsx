import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { useAxiosQuery } from './useAxiosQuery';

/** Mock apiClient — 拦截 axios.get，返回可控的测试数据 */
vi.mock('@/api/client', () => ({
  apiClient: {
    get: vi.fn(),
  },
}));

import { apiClient } from '@/api/client';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = 'QueryClientWrapper';
  return Wrapper;
};

describe('useAxiosQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns data on successful fetch', async () => {
    const mockData = { name: 'test' };
    (apiClient.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ data: mockData });

    const { result } = renderHook(
      () => useAxiosQuery<{ name: string }>({ queryKey: ['test'], url: '/test' }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockData);
  });

  it('calls apiClient.get with correct url', async () => {
    (apiClient.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ data: {} });

    renderHook(
      () => useAxiosQuery({ queryKey: ['test'], url: '/users/1' }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => {
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(apiClient.get).toHaveBeenCalledWith('/users/1', undefined);
    });
  });

  it('passes config to apiClient.get', async () => {
    (apiClient.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ data: {} });
    const config = { headers: { Authorization: 'Bearer token' } };

    renderHook(
      () => useAxiosQuery({ queryKey: ['test'], url: '/secure', config }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => {
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(apiClient.get).toHaveBeenCalledWith('/secure', config);
    });
  });
});
