/**
 * React Router v7 Future Flags — 共享配置
 *
 * 提前适配 React Router v7 的行为变更:
 * - v7_startTransition: 路由状态更新包裹在 React.startTransition 中
 * - v7_relativeSplatPath: Splat 路由的相对路径解析逻辑对齐 v7
 *
 * 在 BrowserRouter 和 MemoryRouter 中统一使用，消除控制台警告。
 */
export const routerFuture = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
} as const;
