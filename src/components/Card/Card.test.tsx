import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import useCartStore from '../../store/cartStore';
import type { Product } from '../../types/product';
import Card from './Card';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product used for Card tests.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4.5, count: 10 },
};

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('Card', () => {
  it('renders the product title, price, image alt text, and rating', () => {
    render(<Card product={product} />);

    expect(screen.getByRole('heading', { name: product.title })).toBeInTheDocument();
    expect(screen.getByText('€12.5')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: product.title })).toHaveAttribute('src', product.image);

    const rating = screen.getByRole('list');
    expect(within(rating).getAllByRole('listitem')).toHaveLength(5);
  });

  it('adds the rendered product to the cart when Add to cart is clicked', async () => {
    const user = userEvent.setup();
    render(<Card product={product} />);

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(useCartStore.getState().items).toEqual([{ ...product, quantity: 1 }]);
  });
});
