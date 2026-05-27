import { Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppRoutes } from '@/routes';
import { ROUTES } from '@/routes/paths';
import { ErrorBoundary } from '@/components/ErrorBoundary';

/** TanStack Query 全局客户端 — 管理缓存、refetch、stale 策略 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

/**
 * 根组件 — 应用壳 + 导航栏 + Error Boundary
 *
 * ErrorBoundary 包裹路由区域，单个页面崩溃时显示 fallback UI，
 * 导航栏和其他页面不受影响。
 */
export const App = () => {
  return (
    <>
      <nav className="flex items-center gap-4 border-b border-gray-200 p-4">
        <Link to={ROUTES.HOME} className="text-blue-600 hover:text-blue-800">
          Home
        </Link>
        <Link to={ROUTES.ABOUT} className="text-blue-600 hover:text-blue-800">
          About
        </Link>
        <Link to={ROUTES.COUNTER} className="text-blue-600 hover:text-blue-800">
          Counter
        </Link>
        <Link to={ROUTES.API_DEMO} className="text-blue-600 hover:text-blue-800">
          API Demo
        </Link>
      </nav>
      <main className="p-4">
        <ErrorBoundary>
          <QueryClientProvider client={queryClient}>
            <AppRoutes />
          </QueryClientProvider>
        </ErrorBoundary>
      </main>
    </>
  );
};
