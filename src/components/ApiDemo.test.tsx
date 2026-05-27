import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { ApiDemo } from './ApiDemo';

/** Mock 两个 hook — 单元测试只测组件渲染，不测网络请求 */
vi.mock('@/hooks/useAxiosQuery', () => ({
  useAxiosQuery: vi.fn(),
}));

vi.mock('@/hooks/useFetchQuery', () => ({
  useFetchQuery: vi.fn(),
}));

import { useAxiosQuery } from '@/hooks/useAxiosQuery';
import { useFetchQuery } from '@/hooks/useFetchQuery';

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

const renderApiDemo = () => {
  return render(
    <QueryClientProvider client={createTestQueryClient()}>
      <MemoryRouter>
        <ApiDemo />
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

describe('ApiDemo', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders heading', () => {
    (useAxiosQuery as ReturnType<typeof vi.fn>).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });
    (useFetchQuery as ReturnType<typeof vi.fn>).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    renderApiDemo();
    expect(screen.getByText('API Demo')).toBeInTheDocument();
  });

  it('shows loading state in both panels', () => {
    (useAxiosQuery as ReturnType<typeof vi.fn>).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });
    (useFetchQuery as ReturnType<typeof vi.fn>).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    renderApiDemo();
    expect(screen.getAllByText('Loading...')).toHaveLength(2);
  });

  it('shows data from both hooks', () => {
    const todo = { userId: 1, id: 1, title: 'Test Todo', completed: false };
    (useAxiosQuery as ReturnType<typeof vi.fn>).mockReturnValue({
      data: todo,
      isLoading: false,
      isError: false,
      error: null,
    });
    (useFetchQuery as ReturnType<typeof vi.fn>).mockReturnValue({
      data: todo,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderApiDemo();
    expect(screen.getAllByText('Test Todo')).toHaveLength(2);
  });
});
