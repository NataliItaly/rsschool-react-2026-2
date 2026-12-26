import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Search from './Search';

describe('Search component', () => {
  test('renders Search button', () => {
    const mockOnSearch = vi.fn();
    render(<Search value="" onSearch={mockOnSearch} />);

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Search');
  });
  test('renders Search input', () => {
    const mockOnSearch = vi.fn();
    render(<Search value="" onSearch={mockOnSearch} />);

    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
  test('restores input value from prop', () => {
    render(<Search value="Morty" onSearch={() => {}} />);

    expect(screen.getByRole('textbox')).toHaveValue('Morty');
  });
  test('updates input value on change', () => {
    render(<Search value="" onSearch={() => {}} />);

    const input = screen.getByRole('textbox');

    fireEvent.change(input, {
      target: { value: 'Rick' },
    });

    expect(input).toHaveValue('Rick');
  });
  test('calls onSearch when button clicked', () => {
    const mockOnSearch = vi.fn();

    render(<Search value="" onSearch={mockOnSearch} />);

    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button');

    fireEvent.change(input, {
      target: { value: 'Rick' },
    });

    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalledWith('Rick');
  });
  test('trims input before search', () => {
    const mockOnSearch = vi.fn();

    render(<Search value="" onSearch={mockOnSearch} />);

    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button');

    fireEvent.change(input, {
      target: { value: '  Rick  ' },
    });

    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalledWith('Rick');
  });
  test('does not call onSearch if same value repeated', () => {
    const mockOnSearch = vi.fn();

    render(<Search value="" onSearch={mockOnSearch} />);

    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'Rick' } });
    fireEvent.click(button);

    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalledTimes(1);
  });
});
