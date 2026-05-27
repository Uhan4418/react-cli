/**
 * 路由路径常量 — 集中管理所有路由路径
 *
 * 优点:
 * - 避免散落硬编码字符串，改路径只需改一处
 * - 支持 TypeScript 类型推断，防止拼写错误
 * - 可在 Link、navigate、测试中直接引用
 *
 * 使用:
 *   <Link to={ROUTES.HOME}>Home</Link>
 *   renderApp(ROUTES.ABOUT);
 */
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  COUNTER: '/counter',
  API_DEMO: '/api-demo',
} as const;

/** 路由路径联合类型 */
export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
