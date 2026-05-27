import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';
import { ROUTES } from '@/routes/paths';
import { routerFuture } from '@/routes/future';

/**
 * App 组件单元测试
 *
 * 测试策略:
 * - 使用 MemoryRouter 替代 BrowserRouter，隔离测试环境
 * - 已知路径使用 ROUTES 常量，404 测试使用原始字符串
 * - findBy* 异步查询: 页面组件使用 React.lazy 懒加载，需等待 micro-tick resolve
 * - getBy* 同步查询: nav 导航链接是同步渲染的，无需等待
 */
describe('App', () => {
  const renderApp = (initialRoute: string = ROUTES.HOME) => {
    return render(
      <MemoryRouter initialEntries={[initialRoute]} future={routerFuture}>
        <App />
      </MemoryRouter>,
    );
  };

  it('renders navigation links', () => {
    renderApp();
    // nav 链接同步渲染，直接 getByText
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Counter')).toBeInTheDocument();
    expect(screen.getByText('API Demo')).toBeInTheDocument();
  });

  it('renders Home page at /', async () => {
    renderApp(ROUTES.HOME);
    // 懒加载组件需要 findByText 等待 Promise resolve
    expect(await screen.findByText('React CLI')).toBeInTheDocument();
  });

  it('renders About page at /about', async () => {
    renderApp(ROUTES.ABOUT);
    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
  });

  it('renders Counter page at /counter', async () => {
    renderApp(ROUTES.COUNTER);
    expect(await screen.findByRole('heading', { name: 'Counter' })).toBeInTheDocument();
    expect(await screen.findByTestId('count-value')).toHaveTextContent('0');
  });

  it('renders NotFound page for unknown routes', async () => {
    renderApp('/this-path-does-not-exist');
    expect(await screen.findByText('404')).toBeInTheDocument();
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Home' })).toBeInTheDocument();
  });

  it('renders ApiDemo page at /api-demo', async () => {
    renderApp(ROUTES.API_DEMO);
    expect(await screen.findByText('API Demo')).toBeInTheDocument();
  });
});
