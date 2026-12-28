import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '../../context/ThemeContext';
import ThemeSwitch from './ThemeSwitch';

describe('ThemeSwitch', () => {
  afterEach(() => {
    cleanup();
    delete document.documentElement.dataset.theme;
  });

  it('exposes an accessible label and switches the theme when clicked', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeSwitch />
      </ThemeProvider>,
    );

    const switchButton = screen.getByRole('button', {
      name: 'Switch to dark theme',
    });
    expect(switchButton).toBeInTheDocument();

    await user.click(switchButton);

    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
