import { useAxiosQuery } from '@/hooks/useAxiosQuery';
import { useFetchQuery } from '@/hooks/useFetchQuery';

/** JSONPlaceholder 返回类型 */
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

/**
 * API Demo 页面 — axios vs fetch 双方案对比
 *
 * 左侧: useAxiosQuery（默认方案 + 拦截器 + 超时）
 * 右侧: useFetchQuery（Service Worker 友好 + streaming 兼容）
 */
export const ApiDemo = () => {
  const axiosResult = useAxiosQuery<Todo>({
    queryKey: ['todo-axios'],
    url: 'https://jsonplaceholder.typicode.com/todos/1',
    staleTime: 60_000,
  });

  const fetchResult = useFetchQuery<Todo>({
    queryKey: ['todo-fetch'],
    url: 'https://jsonplaceholder.typicode.com/todos/1',
    staleTime: 60_000,
  });

  return (
    <div className="max-w-2xl mx-auto mt-12">
      <h1 className="text-3xl font-bold text-gray-900">API Demo</h1>
      <p className="mt-2 text-gray-600">axios (default) vs fetch (SW-friendly)</p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {/* axios */}
        <div className="p-4 border rounded bg-gray-50">
          <h2 className="text-sm text-gray-500 mb-2">useAxiosQuery</h2>
          <ResultView
            isLoading={axiosResult.isLoading}
            isError={axiosResult.isError}
            error={axiosResult.error}
            data={axiosResult.data}
          />
        </div>

        {/* fetch */}
        <div className="p-4 border rounded bg-gray-50">
          <h2 className="text-sm text-gray-500 mb-2">useFetchQuery</h2>
          <ResultView
            isLoading={fetchResult.isLoading}
            isError={fetchResult.isError}
            error={fetchResult.error}
            data={fetchResult.data}
          />
        </div>
      </div>
    </div>
  );
};

/** 结果视图 — 统一展示 loading / error / data 三种状态 */
const ResultView = ({
  isLoading,
  isError,
  error,
  data,
}: {
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  data: Todo | undefined;
}) => {
  if (isLoading) return <p className="text-gray-400">Loading...</p>;
  if (isError) return <p className="text-red-500">Error: {error?.message}</p>;
  if (!data) return null;

  return (
    <div className="text-sm">
      <p>
        <span className="text-gray-400">Title:</span> {data.title}
      </p>
      <p>
        <span className="text-gray-400">Completed:</span>{' '}
        {data.completed ? '✅' : '❌'}
      </p>
    </div>
  );
};
