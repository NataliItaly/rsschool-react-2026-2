import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Pagination from './Pagination';

describe('Pagination', () => {
  it('displays the current page', () => {
    render(<Pagination prevPage={vi.fn()} page={3} nextPage={vi.fn()} hasNext={true} />);

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('disables Prev button on the first page', () => {
    render(<Pagination prevPage={vi.fn()} page={1} nextPage={vi.fn()} hasNext={true} />);

    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
  });

  it('disables Next button when there is no next page', () => {
    render(<Pagination prevPage={vi.fn()} page={2} nextPage={vi.fn()} hasNext={false} />);

    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  it('calls prevPage when Prev is clicked', async () => {
    const user = userEvent.setup();
    const prevPage = vi.fn();

    render(<Pagination prevPage={prevPage} page={2} nextPage={vi.fn()} hasNext={true} />);

    await user.click(screen.getByRole('button', { name: 'Prev' }));

    expect(prevPage).toHaveBeenCalledOnce();
  });

  it('calls nextPage when Next is clicked', async () => {
    const user = userEvent.setup();
    const nextPage = vi.fn();

    render(<Pagination prevPage={vi.fn()} page={2} nextPage={nextPage} hasNext={true} />);

    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(nextPage).toHaveBeenCalledOnce();
  });
});
