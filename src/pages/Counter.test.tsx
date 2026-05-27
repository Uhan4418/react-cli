import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { routerFuture } from '@/routes/future';
import { useCounterStore, initialState } from '@/stores/counterStore';
import { Counter } from './Counter';

describe('Counter page', () => {
  beforeEach(() => {
    useCounterStore.setState(initialState);
  });

  const renderCounter = () => {
    return render(
      <MemoryRouter future={routerFuture}>
        <Counter />
      </MemoryRouter>,
    );
  };

  it('renders initial count of 0', () => {
    renderCounter();
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
  });

  it('increments count when + button is clicked', async () => {
    const user = userEvent.setup();
    renderCounter();

    await user.click(screen.getByRole('button', { name: 'Increase count' }));
    expect(screen.getByTestId('count-value')).toHaveTextContent('1');
  });

  it('decrements count when - button is clicked', async () => {
    const user = userEvent.setup();
    renderCounter();

    await user.click(screen.getByRole('button', { name: 'Decrease count' }));
    expect(screen.getByTestId('count-value')).toHaveTextContent('-1');
  });

  it('increments by 10 when +10 button is clicked', async () => {
    const user = userEvent.setup();
    renderCounter();

    await user.click(screen.getByRole('button', { name: '+10' }));
    expect(screen.getByTestId('count-value')).toHaveTextContent('10');
  });

  it('resets count to 0 when Reset button is clicked', async () => {
    const user = userEvent.setup();
    renderCounter();

    await user.click(screen.getByRole('button', { name: 'Increase count' }));
    await user.click(screen.getByRole('button', { name: 'Increase count' }));
    expect(screen.getByTestId('count-value')).toHaveTextContent('2');

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
  });

  it('handles multiple sequential operations correctly', async () => {
    const user = userEvent.setup();
    renderCounter();

    await user.click(screen.getByRole('button', { name: 'Increase count' }));
    await user.click(screen.getByRole('button', { name: 'Increase count' }));
    await user.click(screen.getByRole('button', { name: 'Increase count' }));
    await user.click(screen.getByRole('button', { name: 'Decrease count' }));

    expect(screen.getByTestId('count-value')).toHaveTextContent('2');
  });
});
