import { describe, it, expect, beforeEach } from 'vitest';
import { useCounterStore, initialState } from './counterStore';

describe('counterStore', () => {
  beforeEach(() => {
    // 每个测试前重置 store 状态，保证测试隔离
    useCounterStore.setState(initialState);
  });

  describe('initial state', () => {
    it('count starts at 0', () => {
      const { count } = useCounterStore.getState();
      expect(count).toBe(0);
    });
  });

  describe('increment', () => {
    it('increases count by 1', () => {
      useCounterStore.getState().increment();
      expect(useCounterStore.getState().count).toBe(1);
    });

    it('supports multiple increments', () => {
      const { increment } = useCounterStore.getState();
      increment();
      increment();
      increment();
      expect(useCounterStore.getState().count).toBe(3);
    });
  });

  describe('decrement', () => {
    it('decreases count by 1', () => {
      useCounterStore.getState().decrement();
      expect(useCounterStore.getState().count).toBe(-1);
    });

    it('handles negative values', () => {
      const { decrement } = useCounterStore.getState();
      decrement();
      decrement();
      expect(useCounterStore.getState().count).toBe(-2);
    });
  });

  describe('reset', () => {
    it('resets count to 0 after modifications', () => {
      const store = useCounterStore.getState();
      store.increment();
      store.increment();
      expect(useCounterStore.getState().count).toBe(2);

      useCounterStore.getState().reset();
      expect(useCounterStore.getState().count).toBe(0);
    });
  });

  describe('incrementBy', () => {
    it('increases count by the given step', () => {
      useCounterStore.getState().incrementBy(5);
      expect(useCounterStore.getState().count).toBe(5);
    });

    it('works with negative step', () => {
      useCounterStore.getState().incrementBy(-3);
      expect(useCounterStore.getState().count).toBe(-3);
    });

    it('works with zero step', () => {
      useCounterStore.getState().incrementBy(0);
      expect(useCounterStore.getState().count).toBe(0);
    });
  });
});
