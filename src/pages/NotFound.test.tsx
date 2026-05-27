import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { routerFuture } from '@/routes/future';
import { NotFound } from './NotFound';

describe('NotFound page', () => {
  const renderNotFound = () => {
    return render(
      <MemoryRouter future={routerFuture}>
        <NotFound />
      </MemoryRouter>,
    );
  };

  it('renders 404 heading', () => {
    renderNotFound();
    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('renders description text', () => {
    renderNotFound();
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });

  it('renders a link back to home', () => {
    renderNotFound();
    const link = screen.getByRole('link', { name: 'Back to Home' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/');
  });
});
