import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { useFetchQuery } from './useFetchQuery';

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

describe('useFetchQuery', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns data on successful fetch', async () => {
    const mockData = { title: 'test todo' };
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve(mockData),
    } as Response);

    const { result } = renderHook(
      () => useFetchQuery<{ title: string }>({ queryKey: ['todo'], url: '/todos/1' }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockData);
  });

  it('calls fetch with correct url and init', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve({}),
    } as Response);

    const init = { headers: { 'X-Custom': 'value' } };
    renderHook(
      () => useFetchQuery({ queryKey: ['test'], url: '/data', init }),
      { wrapper: createWrapper() },
    );

    await waitFor(() =>
      expect(fetchSpy).toHaveBeenCalledWith('/data', init),
    );
  });
});
