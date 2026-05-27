import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/paths';

/** 404 页面 — 访问未定义路径时展示 */
export const NotFound = () => {
  return (
    <div className="max-w-2xl mx-auto mt-24 text-center">
      <h1 className="text-6xl font-bold text-gray-300">404</h1>
      <p className="mt-4 text-lg text-gray-600">Page not found</p>
      <Link
        to={ROUTES.HOME}
        className="mt-6 inline-block text-blue-600 hover:text-blue-800 underline"
      >
        Back to Home
      </Link>
    </div>
  );
};
