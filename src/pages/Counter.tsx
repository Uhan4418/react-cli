import { useCounterStore } from '@/stores/counterStore';

/**
 * 计数器页面 — Zustand 状态管理示例
 *
 * 展示了 useCounterStore 的两种用法:
 * 1. 选择器模式 (s) => s.xxx — 精确订阅，避免不必要的 re-render
 * 2. getState() — 在事件处理中获取最新状态，无需订阅
 */
export const Counter = () => {
  const count = useCounterStore((s) => s.count);
  const increment = useCounterStore((s) => s.increment);
  const decrement = useCounterStore((s) => s.decrement);
  const reset = useCounterStore((s) => s.reset);
  const incrementBy = useCounterStore((s) => s.incrementBy);

  return (
    <div className="max-w-2xl mx-auto mt-12">
      <h1 className="text-3xl font-bold text-gray-900">Counter</h1>
      <p className="mt-2 text-gray-600">Zustand state management demo</p>

      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          aria-label="Decrease count"
        >
          -
        </button>

        <span className="text-2xl font-mono min-w-[3ch] text-center" data-testid="count-value">
          {count}
        </span>

        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          aria-label="Increase count"
        >
          +
        </button>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => incrementBy(10)}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
        >
          +10
        </button>
        <button
          onClick={reset}
          className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
