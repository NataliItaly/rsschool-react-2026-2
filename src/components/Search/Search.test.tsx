import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Search from './Search';

describe('Search component', () => {
  test('renders Search input', () => {
    const mockOnSearch = vi.fn();
    render(<Search value="" onSearch={mockOnSearch} />);

    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
  test('restores input value from prop', () => {
    render(<Search value="Morty" onSearch={() => {}} />);

    expect(screen.getByRole('textbox')).toHaveValue('Morty');
  });
  test('calls onSearch when input changes', () => {
    const mockOnSearch = vi.fn();

    render(<Search value="" onSearch={mockOnSearch} />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'Rick' },
    });

    expect(mockOnSearch).toHaveBeenCalledWith('Rick');
  });

  test('passes the exact input value, including spaces', () => {
    const mockOnSearch = vi.fn();

    render(<Search value="" onSearch={mockOnSearch} />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'Rick Smith' },
    });

    expect(mockOnSearch).toHaveBeenCalledWith('Rick Smith');
  });

  test('does not manage input value internally', () => {
    const mockOnSearch = vi.fn();

    render(<Search value="Rick" onSearch={mockOnSearch} />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'Morty' },
    });

    expect(screen.getByRole('textbox')).toHaveValue('Rick');
    expect(mockOnSearch).toHaveBeenCalledWith('Morty');
  });
  /* test('updates input value on change', () => {
    render(<Search value='' onSearch={() => {}} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, {
      target: { value: 'Rick' },
    });

    expect(input).toHaveValue('Rick');
  }); */
});
