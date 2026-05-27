const { defineConfig } = require('vitest/config');
const path = require('path');

module.exports = defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    /** jsdom 模拟浏览器 DOM 环境 */
    environment: 'jsdom',
    /** 测试文件匹配模式 */
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    /** 每次测试前自动导入 @testing-library/jest-dom 的匹配器 */
    setupFiles: ['@testing-library/jest-dom/vitest'],
    /** 全局暴露 describe/it/expect，无需手动 import */
    globals: true,
    /** CSS Modules 处理 */
    css: { modules: { classNameStrategy: 'non-scoped' } },
    /** 覆盖率配置 */
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/@types', 'src/**/*.d.ts'],
    },
  },
});
