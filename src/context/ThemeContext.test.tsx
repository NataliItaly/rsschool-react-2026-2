import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeContextProbe() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <output aria-label="Current theme">{theme}</output>
      <button type="button" onClick={toggleTheme}>
        Toggle theme
      </button>
    </>
  );
}

describe('ThemeProvider', () => {
  afterEach(() => {
    cleanup();
    delete document.documentElement.dataset.theme;
  });

  it('provides the light theme initially and synchronizes it to the document', () => {
    render(
      <ThemeProvider>
        <ThemeContextProbe />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText('Current theme')).toHaveTextContent('light');
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('updates the context value and document theme when toggled', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeContextProbe />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));

    expect(screen.getByLabelText('Current theme')).toHaveTextContent('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
