import { create } from 'zustand';

/** Counter Store 状态类型 */
export interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  /** 按指定步长增加，用于批量操作 */
  incrementBy: (step: number) => void;
}

/** 初始状态 — 在测试中用于 reset */
export const initialState = {
  count: 0,
} as const;

/**
 * 计数器 Store — Zustand 示例
 *
 * 使用方式:
 *   const count = useCounterStore((s) => s.count);
 *   const increment = useCounterStore((s) => s.increment);
 *
 * 选择器模式 (s) => s.xxx 可避免不必要的 re-render
 */
export const useCounterStore = create<CounterState>((set) => ({
  ...initialState,

  increment: () => set((state) => ({ count: state.count + 1 })),

  decrement: () => set((state) => ({ count: state.count - 1 })),

  reset: () => set({ count: initialState.count }),

  incrementBy: (step) => set((state) => ({ count: state.count + step })),
}));
