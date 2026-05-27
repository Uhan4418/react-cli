# Project Requirements Document — React CLI

> 版本: 1.0.0  
> 最后更新: 2026-05-24  
> 本文档随项目推进持续更新，所有架构决策和技术选型变更均记录于此。

---

## 1. 项目概述

### 1.1 项目定位

搭建一个**生产级 React CLI 脚手架**，具备完整的工程化体系，可直接用于中大型前端项目的快速启动和长期维护。

### 1.2 核心目标

- 类型安全：全链路 TypeScript，严格模式，杜绝隐性类型错误
- 构建性能：大项目场景下保证打包速度和产物体积
- 开发体验：HMR、路径别名、代码规范自动化、环境区分
- 可测试性：单元测试 + 覆盖率体系
- 可维护性：完善的代码规范、注释、类型声明

---

## 2. 技术栈

| 类别 | 技术选型 | 版本 | 选型理由 |
|------|----------|------|----------|
| 框架 | React | 18.x | 稳定 LTS，生态成熟 |
| 语言 | TypeScript | 5.x | 严格模式，类型安全 |
| 构建 | Webpack 5 | 5.x | 生产级构建，插件生态丰富 |
| 编译器 | esbuild-loader | 4.x | 构建速度比 babel 快 10-100 倍 |
| 类型检查 | fork-ts-checker-webpack-plugin | 9.x | 独立进程做类型检查，不阻塞构建 |
| 路由 | React Router | 6.x | 声明式路由，支持嵌套 |
| 样式方案 | Tailwind CSS + Sass/SCSS | 3.x + 1.x | 原子化 CSS + CSS Modules 双方案 |
| 测试 | Vitest + React Testing Library | 4.x + 16.x | 速度快，原生 TS 支持，Jest 兼容 |
| 代码规范 | ESLint + Prettier | 8.x + 3.x | 业界标准，TypeScript + React 规则完备 |
| 包管理 | pnpm | 10.x | 磁盘空间节省，严格的依赖管理 |

---

## 3. 功能需求

### 3.1 命令行脚本

| 命令 | 功能 |
|------|------|
| `pnpm dev` | 启动开发服务器（Webpack Dev Server + HMR） |
| `pnpm build` | 生产环境构建（代码压缩 + Tree Shaking + 文件哈希） |
| `pnpm lint` | ESLint 检查 + 自动修复 |
| `pnpm lint:check` | ESLint 检查（仅报错，不修复） |
| `pnpm format` | Prettier 格式化代码 |
| `pnpm format:check` | Prettier 格式检查 |
| `pnpm type-check` | TypeScript 类型检查（独立于构建） |
| `pnpm test` | 运行单元测试 |
| `pnpm test:watch` | 监听模式运行测试 |
| `pnpm test:coverage` | 运行测试并生成覆盖率报告 |
| `pnpm analyze` | 生成打包分析报告（webpack-bundle-analyzer） |

### 3.2 开发环境

- [x] HMR（Hot Module Replacement）— React Fast Refresh
- [x] Source Map — dev: `eval-cheap-module-source-map`
- [x] 路径别名 — `@/` 映射到 `src/`
- [x] 环境变量管理 — dotenv-webpack，按环境加载 `.env` 文件
- [x] 开发服务器端口配置、historyApiFallback（SPA 路由支持）

### 3.3 生产环境

- [x] JS 压缩 — TerserPlugin（Webpack 5 内置）
- [x] CSS 提取 + 压缩 — mini-css-extract-plugin + css-minimizer-webpack-plugin
- [x] Code Splitting — splitChunks（vendor + common chunks）
- [x] Tree Shaking — ES Module + sideEffects 标记
- [x] 文件哈希 — 文件名带 contenthash，长效缓存
- [x] 构建缓存 — Webpack 5 filesystem cache

### 3.4 资源处理

- [x] TypeScript/TSX — esbuild-loader 编译
- [x] SCSS/CSS — sass-loader + css-loader + PostCSS (Tailwind + Autoprefixer)
- [x] CSS Modules — `.module.scss` / `.module.css`
- [x] 图片/字体 — Webpack 5 Asset Modules
- [x] SVG — @svgr/webpack（可作为 React 组件导入）
- [x] HTML — html-webpack-plugin 自动注入

### 3.5 多进程构建

- [x] thread-loader — 为重型 loader 开启多进程（可选）
- [x] fork-ts-checker-webpack-plugin — TypeScript 类型检查独立进程

### 3.6 测试体系

- [x] 单元测试 — Vitest + React Testing Library
- [x] DOM 模拟 — jsdom
- [x] 覆盖率报告 — v8 provider，text/lcov/html 输出
- [ ] E2E 测试 — 待定

---

## 4. 非功能需求

### 4.1 性能指标

- 开发服务器启动时间：< 5s（中型项目）
- HMR 响应时间：< 1s
- 生产构建时间：< 60s（中型项目）
- 首屏 JS 体积：< 200KB（gzip）
- 测试运行时间：< 10s（100 个单元测试）

### 4.2 代码规范

- ESLint：TypeScript 严格检查 + React 最佳实践
- Prettier：统一代码风格（单引号、尾逗号、100 字符换行）
- 函数组件：统一使用箭头函数声明
- 类型导入：使用 `import type` 语法
- console：仅允许 `warn` 和 `error`

### 4.3 浏览器兼容性

- 目标：ES2020+ 浏览器（Chrome 80+, Firefox 80+, Safari 14+, Edge 80+）
- 不兼容 IE 11

---

## 5. 项目结构

```
REACT-CLI/
├── public/
│   └── index.html              # HTML 模板
├── src/
│   ├── @types/                 # 全局类型声明
│   │   └── global.d.ts
│   ├── components/             # 通用组件
│   ├── pages/                  # 页面组件
│   │   ├── Home.tsx
│   │   └── About.tsx
│   ├── styles/                 # 全局样式
│   │   └── globals.scss
│   ├── App.tsx                 # 根组件（路由）
│   ├── App.test.tsx            # App 测试
│   └── index.tsx               # 应用入口
├── webpack/                    # Webpack 配置
│   ├── webpack.common.js
│   ├── webpack.dev.js
│   └── webpack.prod.js
├── .editorconfig
├── .eslintignore
├── .eslintrc.js
├── .gitignore
├── .prettierrc
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vitest.config.ts
├── package.json
└── REQUIREMENTS.md             # 本文档
```

---

## 6. 决策记录

| 日期 | 决策 | 理由 |
|------|------|------|
| 2026-05-24 | esbuild-loader 替代 babel-loader | 构建速度提升 10-100 倍，配合 fork-ts-checker 保证类型安全 |
| 2026-05-24 | Tailwind CSS v3 引入 | 用户需求，原子化 CSS 提高开发效率 |
| 2026-05-24 | Sass/SCSS 保留 | 与 Tailwind 互补，适合复杂组件样式和 CSS Modules |
| 2026-05-24 | React Router v6 引入 | 用户需求，支持多页面路由 |
| 2026-05-24 | pnpm 包管理器 | 用户需求，磁盘节省 + 严格依赖管理 |
| 2026-05-24 | Vitest 测试框架 | 与 esbuild 理念一致，原生 TS/ESM 支持，比 Jest 更快 |
| 2026-05-24 | Vitest 降级至 v2 + jsdom v24 | Vitest 3+/4+ 使用 ESM-only 依赖，与 CJS webpack 配置冲突 |
| 2026-05-24 | BrowserRouter 上提至 index.tsx | 解耦 Router 与 App，使测试可用 MemoryRouter 替代 |
| 2026-05-24 | Zustand v5 状态管理 | ~1KB，无 Provider，基于 hooks，测试友好（getState/setState） |
| 2026-05-24 | Playwright E2E 测试 | 微软出品，自动等待，trace viewer，多浏览器支持 |
| 2026-05-24 | GitHub Actions CI/CD | push/PR 自动 lint → type-check → test → build → e2e |

---

## 7. 待办事项

- [x] 阶段二：Webpack 三环境配置（common/dev/prod）
- [x] 阶段三：样式 + 资源处理完整配置
- [x] 阶段四：生产构建优化（splitChunks + gzip + Terser + CssMinimizer）
- [x] 阶段五：开发体验增强（dotenv、React Refresh、HMR、路径别名）
- [x] 阶段六：多进程构建配置（thread-loader + fork-ts-checker）
- [x] 阶段七：代码注释规范 + Code Review
- [x] 阶段八：Zustand 状态管理（counterStore + 单元测试 + 集成测试 + 回归测试）
- [x] 阶段九：Playwright E2E 测试
- [x] 阶段十：CI/CD (GitHub Actions)
- [ ] 组件文档方案（Storybook 等）
