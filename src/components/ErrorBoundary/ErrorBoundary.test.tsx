import { fireEvent, render, screen } from '@testing-library/react';
import { useState, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import ErrorBoundary from './ErrorBoundary';

function BrokenComponent(): ReactNode {
  throw new Error('Test error');
}

function TestApp() {
  const [shouldThrow, setShouldThrow] = useState(false);

  return (
    <>
      <button onClick={() => setShouldThrow(true)}>Trigger Error</button>

      <ErrorBoundary onReset={() => setShouldThrow(false)}>
        {shouldThrow ? <BrokenComponent /> : <p>Weather information</p>}
      </ErrorBoundary>
    </>
  );
}

describe('ErrorBoundary', () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary onReset={vi.fn()}>
        <p>Weather information</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText('Weather information')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('catches rendering errors and displays fallback UI', () => {
    render(
      <ErrorBoundary onReset={vi.fn()}>
        <BrokenComponent />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.queryByText('Test error')).not.toBeInTheDocument();
  });

  it('logs the error and React component stack', () => {
    const error = new Error('Test error');

    function BrokenComponent(): ReactNode {
      throw error;
    }

    render(
      <ErrorBoundary onReset={vi.fn()}>
        <BrokenComponent />
      </ErrorBoundary>,
    );

    expect(consoleError).toHaveBeenCalledWith(
      'Error caught by ErrorBoundary:',
      error,
      expect.stringContaining('BrokenComponent'),
    );
  });

  it('resets the error boundary and restores children', () => {
    render(<TestApp />);

    fireEvent.click(screen.getByRole('button', { name: 'Trigger Error' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Weather information')).toBeInTheDocument();
  });
});
