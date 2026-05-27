# React CLI

Production-grade React 脚手架，基于 TypeScript + Webpack 5，集成完整的工程化体系。

<!-- CI 状态徽章 — 推送仓库后取消注释
[![CI](https://github.com/<user>/<repo>/actions/workflows/ci.yml/badge.svg)](https://github.com/<user>/<repo>/actions/workflows/ci.yml)
-->

## 技术栈

| 类别 | 技术 | 说明 |
|------|------|------|
| 框架 | React 18 | 函数组件 + Hooks |
| 语言 | TypeScript 5 | 严格模式，全链路类型安全 |
| 构建 | Webpack 5 | 生产级构建，持久化缓存 |
| 编译器 | esbuild-loader | 比 babel 快 10-100 倍 |
| 路由 | React Router 6 | 客户端路由，声明式配置 |
| 样式 | Tailwind CSS 3 + Sass | 原子化 CSS + CSS Modules |
| 测试 | Vitest + React Testing Library | 单元测试 + 覆盖率 |
| 规范 | ESLint + Prettier | 代码质量 + 风格统一 |
| 包管理 | pnpm | 磁盘节省，严格依赖 |

## 前置要求

- **Node.js** >= 18
- **pnpm** >= 9（如未安装：`npm install -g pnpm`）

```bash
# 确认环境
node --version   # >= 18
pnpm --version   # >= 9
```

## 快速开始

```bash
# 1. 克隆项目后安装依赖
pnpm install

# 2. 启动开发服务器
pnpm dev

# 3. 浏览器访问
# http://localhost:3000
```

## 可用命令

### 开发

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器（端口 3000，HMR 热更新） |
| `pnpm build` | 生产构建，产物输出到 `dist/` |
| `pnpm analyze` | 构建并打开 Bundle 分析报告 |

### 代码质量

| 命令 | 说明 |
|------|------|
| `pnpm lint` | ESLint 检查 + 自动修复 |
| `pnpm lint:check` | ESLint 检查（仅报错） |
| `pnpm format` | Prettier 格式化 |
| `pnpm format:check` | Prettier 格式检查 |
| `pnpm type-check` | TypeScript 类型检查 |

### 测试

| 命令 | 说明 |
|------|------|
| `pnpm test` | 运行全部测试 |
| `pnpm test:watch` | 监听模式 |
| `pnpm test:coverage` | 运行测试并生成覆盖率报告 |

## 项目结构

```
react-cli/
├── .vscode/                   # 编辑器配置（共享）
│   ├── settings.json          # formatOnSave, ESLint auto-fix
│   └── extensions.json        # 推荐插件
├── webpack/                   # Webpack 配置（按环境分离）
│   ├── webpack.common.js      # 公共配置
│   ├── webpack.dev.js         # 开发环境
│   └── webpack.prod.js        # 生产环境
├── public/
│   └── index.html             # HTML 模板
├── src/
│   ├── @types/                # 全局类型声明
│   │   └── global.d.ts        # CSS Module, SVG, 图片, 环境变量类型
│   ├── components/            # 通用组件
│   ├── pages/                 # 页面组件
│   │   ├── Home.tsx           # 首页
│   │   └── About.tsx          # About 页
│   ├── styles/
│   │   └── globals.scss       # Tailwind 入口
│   ├── App.tsx                # 根组件（路由定义）
│   ├── App.test.tsx           # App 单元测试
│   └── index.tsx              # 应用入口
├── .editorconfig              # 编辑器统一配置
├── .env                       # 通用环境变量
├── .env.development           # 开发环境变量
├── .env.production            # 生产环境变量
├── .eslintrc.js               # ESLint 配置
├── .gitignore
├── .prettierrc                # Prettier 配置
├── tailwind.config.js         # Tailwind CSS 配置
├── postcss.config.js          # PostCSS 配置
├── vitest.config.js           # Vitest 配置
├── tsconfig.json              # TypeScript 配置
├── package.json
├── CODE_REVIEW.md             # Code Review 检查清单
└── REQUIREMENTS.md            # 需求文档
```

## 环境变量

按运行模式自动加载对应的 `.env` 文件：

| 文件 | 作用域 |
|------|--------|
| `.env` | 所有环境 |
| `.env.development` | `pnpm dev` |
| `.env.production` | `pnpm build` |
| `.env.local` | 本地覆盖（不提交 Git） |

在代码中通过 `process.env.XXX` 访问：

```typescript
console.log(process.env.APP_TITLE);       // "React CLI"
console.log(process.env.API_BASE_URL);    // "/api"
```

> 新增变量后需在 `src/@types/global.d.ts` 的 `ProcessEnv` 接口中声明类型。

### 开发代理

开发环境下，前端 `localhost:3000` 请求 `/api/*` 会自动代理到后端服务，无需处理 CORS：

```bash
# .env.development
PROXY_TARGET=http://localhost:8080   # 后端地址
```

```typescript
// 请求 /api/users → webpack devServer 代理 → http://localhost:8080/api/users
const { data } = useAxiosQuery<User[]>({ queryKey: ['users'], url: '/users' });
```

多后端场景可在 `webpack/webpack.dev.js` → `devServer.proxy` 中扩展路由规则（如 `/auth` → `localhost:8081`）。

---

## 开发指南

### 添加页面

```bash
# 1. 创建页面组件
# src/pages/NewPage.tsx

# 2. 在 App.tsx 中注册路由
# <Route path="/new" element={<NewPage />} />

# 3. 添加导航链接
# <Link to="/new">New Page</Link>
```

### 添加组件

```bash
# 所有通用组件放在 src/components/
# src/components/Button.tsx
```

### 样式开发

- **Tailwind utility classes**：直接在 JSX 中使用，适合快速开发
- **CSS Modules**：`.module.scss` 文件，适合复杂组件样式
- **全局样式**：`src/styles/globals.scss`，适合重置样式、自定义 CSS 变量

```tsx
// Tailwind
<div className="flex items-center gap-4 p-4">

// CSS Modules
import styles from './Component.module.scss';
<div className={styles.container}>
```

### 路径别名

使用 `@/` 替代相对路径：

```typescript
import { Button } from '@/components/Button';  // ✅
import { Button } from '../../../components/Button';  // ❌ 避免
```

### SVG 使用

```tsx
// 作为 React 组件（可控制 fill/stroke 等属性）
import { ReactComponent as Logo } from '@/assets/logo.svg';
<Logo width={32} height={32} />

// 作为 URL 字符串
import logoUrl from '@/assets/logo.svg';
<img src={logoUrl} alt="logo" />
```

## 状态管理 (Zustand)

项目使用 [Zustand](https://github.com/pmndrs/zustand) 进行状态管理，轻量 (~1KB) 且无需 Provider 包裹。

### 创建 Store

```typescript
// src/stores/counterStore.ts
import { create } from 'zustand';

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```

### 在组件中使用

```typescript
// 选择器模式 — 精确订阅，避免不必要的 re-render
const count = useCounterStore((s) => s.count);
const increment = useCounterStore((s) => s.increment);
```

### Store 单元测试

```typescript
// src/stores/counterStore.test.ts
import { useCounterStore, initialState } from './counterStore';

beforeEach(() => {
  useCounterStore.setState(initialState); // 测试隔离
});

it('increments count', () => {
  useCounterStore.getState().increment();
  expect(useCounterStore.getState().count).toBe(1);
});
```

- **纯 Store 测试**：不依赖 React，使用 `getState()` 直接读写状态
- **集成测试**：渲染组件 + 模拟用户交互，验证 UI 与 store 的联动

## 构建优化

### 体积优化

- **Code Splitting**：vendor（node_modules）+ common（多引用公共代码）自动拆分
- **Tree Shaking**：ES Module 死代码消除
- **JS 压缩**：TerserPlugin（移除 console）
- **CSS 压缩**：CssMinimizerPlugin
- **图片内联**：< 8KB 的图片转为 base64
- **gzip 预压缩**：> 10KB 的文件生成 `.gz`

### 速度优化

- **esbuild-loader**：极速 JS/TS 编译
- **filesystem cache**：二次构建大幅提速
- **thread-loader**：生产构建时 sass-loader 多进程编译
- **fork-ts-checker**：TypeScript 类型检查在独立进程，不阻塞构建

### 构建分析

```bash
pnpm analyze
```

自动打开浏览器展示各模块体积占比。

## 测试

```bash
# 编写测试
# src/components/Button.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
  });
});
```

测试查询优先级：`getByRole` > `getByLabelText` > `getByText` > `getByTestId`

### E2E 测试 (Playwright)

端到端测试从用户视角验证关键业务流程：

```bash
# 运行 E2E 测试（自动启动 dev server）
pnpm e2e

# UI 模式 — 可视化和调试
pnpm e2e:ui
```

测试文件位于 `e2e/` 目录，覆盖：
- 页面导航（Home / About / Counter）
- 计数器交互（增减、批量操作、重置）

---

---

## CI/CD

项目使用 GitHub Actions 自动化流水线，配置文件位于 `.github/workflows/ci.yml`。

### 触发条件

- **Push** 到 `main` / `develop` 分支
- **Pull Request** 到 `main` 分支

### 流水线步骤

```
check job                    e2e job (depends on check)
├── pnpm install             ├── pnpm install
├── ESLint                   ├── playwright install chromium
├── Type Check               ├── E2E tests
├── Unit Tests               └── Upload report (on failure)
└── Build
```

### 缓存策略

- `actions/setup-node` 内置 `cache: 'pnpm'`，自动缓存 pnpm store
- Webpack 5 filesystem cache（本地开发）

> 推送仓库后，在 README 顶部取消注释 CI 状态徽章即可显示构建状态。

---

## Code Review

提交 PR 前请对照 [CODE_REVIEW.md](./CODE_REVIEW.md) 自检，确保：

- `pnpm type-check` 通过
- `pnpm lint:check` 通过
- `pnpm format:check` 通过
- `pnpm test` 通过
- `pnpm build` 通过

## VS Code 推荐插件

打开项目后，VS Code 会提示安装推荐插件：

- **ESLint** — 代码检查
- **Prettier** — 代码格式化
- **Tailwind CSS IntelliSense** — Tailwind 类名提示
- **EditorConfig** — 编辑器配置

---

> 详细需求与决策记录见 [REQUIREMENTS.md](./REQUIREMENTS.md)。
