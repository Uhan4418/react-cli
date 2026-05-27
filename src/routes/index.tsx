import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from './paths';
import { Loading } from '@/components/Loading';

/**
 * 页面级懒加载 — 使用 React.lazy + import() 动态导入
 *
 * 每个页面组件被 webpack 拆分为独立 chunk，仅在首次访问时按需加载。
 * .then() 模式保留了命名导出，无需将组件改为 default export。
 */
const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const Counter = lazy(() => import('@/pages/Counter').then((m) => ({ default: m.Counter })));
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));
const ApiDemo = lazy(() =>
  import('@/components/ApiDemo').then((m) => ({ default: m.ApiDemo })),
);

/**
 * 集中式路由定义 — 项目中所有路由的单一来源。
 *
 * 新增页面时:
 * 1. 在 ROUTES 常量中添加路径
 * 2. 在此文件中添加 lazy() 导入
 * 3. 添加 <Route> 元素
 * 4. 在 App.tsx nav 中添加 <Link>
 */
export const AppRoutes = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.COUNTER} element={<Counter />} />
        <Route path={ROUTES.API_DEMO} element={<ApiDemo />} />
        {/* 通配路由 — 匹配所有未定义路径，放在最后 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
