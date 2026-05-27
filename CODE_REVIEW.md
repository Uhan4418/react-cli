# Code Review Checklist — React CLI

> 每次 PR 合并前，Reviewer 需逐项确认。非适用项标记 N/A 并注明原因。

---

## 1. TypeScript 类型安全

- [ ] **无 `any` 类型逃逸**: 新增代码中无 `as any` 或显式 `any` 声明（除非有充分理由 + 注释说明）
- [ ] **类型导入分离**: 类型导入使用 `import type { ... }` (ESLint: `@typescript-eslint/consistent-type-imports`)
- [ ] **无 unused 变量/参数**: `@typescript-eslint/no-unused-vars` 已启用，`_` 前缀表示有意忽略
- [ ] **strictNullChecks**: 对可能为 `null`/`undefined` 的值进行了守卫检查
- [ ] **全局类型声明**: 新增非标准模块类型已添加到 `src/@types/global.d.ts`
- [ ] **环境变量类型**: 新增 `process.env.XXX` 已在 `global.d.ts` 的 `ProcessEnv` 中声明
- [ ] **API 返回类型**: 外部数据（API 响应、localStorage 等）有显式类型定义或验证

## 2. React 组件规范

- [ ] **函数组件声明**: 统一使用箭头函数 (`react/function-component-definition` 规则)
- [ ] **Props 类型定义**: 每个组件有明确的 Props 接口（使用 `interface` 而非 `type` 作为组件 Props）
- [ ] **无过多 Props**: 超过 5 个 Props 考虑拆分为子组件或使用组合模式
- [ ] **key 属性**: 列表渲染时 `key` 使用稳定唯一标识（非数组 index）
- [ ] **无直接 DOM 操作**: 优先使用 React 状态管理，避免 `document.querySelector` 等
- [ ] **Hooks 依赖数组**: `useEffect`/`useMemo`/`useCallback` 的依赖数组完整且正确 (`react-hooks/exhaustive-deps`)
- [ ] **过早返回/条件渲染**: 对 loading/error/empty 状态进行了处理

## 3. 样式规范

- [ ] **优先 Tailwind utility**: 新样式优先使用 Tailwind 类，避免自定义 CSS（除非组件有复杂样式逻辑）
- [ ] **CSS Modules 命名**: `.module.scss` 文件中的类名使用 camelCase，配合 `exportLocalsConvention: 'camelCaseOnly'`
- [ ] **响应式**: UI 组件考虑移动端/桌面端适配（Tailwind `sm:`/`md:`/`lg:` 断点）
- [ ] **无内联 style 对象**: 动态样式使用 Tailwind 条件类或 CSS Modules，避免 `style={{}}`（有性能影响）

## 4. 路由规范

- [ ] **路径常量**: 路由路径应定义为常量或枚举，避免散落字符串
- [ ] **BrowserRouter 隔离**: `BrowserRouter` 仅在 `index.tsx` 入口使用，页面/组件不直接依赖 Router 类型
- [ ] **404 处理**: 新增路由应添加通配 `*` 路由的 fallback 行为

## 5. 性能考量

- [ ] **无不必要的 re-render**: 检查 `React.memo`、`useMemo`、`useCallback` 的使用是否合理
- [ ] **懒加载**: 大型页面/组件使用 `React.lazy` + `Suspense` 动态导入
- [ ] **Bundle 体积**: 新增 >100KB 的依赖需要说明理由并评估 tree-shakable 替代方案
- [ ] **图片优化**: 图片使用适当格式（WebP），指定宽高避免 layout shift

## 6. 测试规范

- [ ] **新功能有对应测试**: 新增组件/工具函数有对应的 `*.test.ts(x)` 文件
- [ ] **测试覆盖核心逻辑**: 重点覆盖边界条件、错误路径、用户交互
- [ ] **使用语义化查询**: 优先 `getByRole` > `getByLabelText` > `getByText` > `getByTestId`
- [ ] **无 flaky tests**: 无依赖定时器/随机值/外部网络的不稳定测试
- [ ] **`pnpm test` 通过**: 所有测试在本地通过

## 7. 代码注释

- [ ] **公共 API 有 JSDoc**: 导出的函数/组件/Hooks 有 JSDoc 注释（说明用途、参数、返回值）
- [ ] **非显而易见的逻辑有注释**: 复杂算法、workaround、性能优化等有解释 WHY 而非 WHAT
- [ ] **无已注释的死代码**: 删除用 `//` 注释掉的旧代码，可通过 Git 历史追溯

## 8. 构建与工具链

- [ ] **`pnpm type-check` 通过**: 无 TypeScript 编译错误
- [ ] **`pnpm lint:check` 通过**: 无 ESLint 错误或 warning
- [ ] **`pnpm format:check` 通过**: 所有文件已格式化
- [ ] **`pnpm build` 通过**: 生产构建成功，产物大小无异常增长
- [ ] **无 console.log 残留**: 仅允许 `console.warn` / `console.error` (ESLint: `no-console`)

## 9. 安全

- [ ] **无 XSS 风险**: 不使用 `dangerouslySetInnerHTML` 除非对内容做了充分的 sanitize
- [ ] **环境变量安全**: 敏感信息（API Key、Secret）不提交到代码仓库，使用 `.env.local`
- [ ] **依赖安全**: 无已知漏洞的依赖版本（`pnpm audit`）

---

## Review 完成标记

- [ ] **以上检查项已复核，可安全合并**

> 如发现不符合项，请在 PR 中标注 `🔴 blocker` / `🟡 suggestion` / `🟢 nit` 区分严重程度。
