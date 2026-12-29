import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import useCartStore from '../../store/cartStore';
import type { Product } from '../../types/product';
import Cart from './Cart';

const productA: Product = {
  id: 1,
  title: 'First product',
  price: 12.5,
  description: 'First product for Cart tests.',
  category: 'test',
  image: 'https://example.com/first-product.png',
  rating: { rate: 4, count: 10 },
};

const productB: Product = {
  id: 2,
  title: 'Second product',
  price: 8,
  description: 'Second product for Cart tests.',
  category: 'test',
  image: 'https://example.com/second-product.png',
  rating: { rate: 3, count: 5 },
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

describe('Cart rendering', () => {
  it('shows an empty-cart message when there are no items', () => {
    render(<Cart />);

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('renders cart products with their unit prices and quantities', () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(productA);
    addItem(productB);
    updateQuantity(productA.id, 2);

    render(<Cart />);

    const firstItem = screen.getByText(productA.title).closest('li');
    const secondItem = screen.getByText(productB.title).closest('li');

    expect(firstItem).not.toBeNull();
    expect(secondItem).not.toBeNull();
    expect(within(firstItem as HTMLLIElement).getByText('12.5 €')).toBeInTheDocument();
    expect(within(firstItem as HTMLLIElement).getByText('2')).toBeInTheDocument();
    expect(within(secondItem as HTMLLIElement).getByText('8 €')).toBeInTheDocument();
    expect(within(secondItem as HTMLLIElement).getByText('1')).toBeInTheDocument();
  });
});

describe('Cart quantity controls', () => {
  it('increases quantity in the rendered cart when the increase button is clicked', async () => {
    const user = userEvent.setup();
    useCartStore.getState().addItem(productA);
    render(<Cart />);

    const firstItem = screen.getByText(productA.title).closest('li');
    expect(firstItem).not.toBeNull();

    await user.click(
      within(firstItem as HTMLLIElement).getByRole('button', {
        name: `Increase quantity of ${productA.title}`,
      }),
    );

    expect(within(firstItem as HTMLLIElement).getByText('2')).toBeInTheDocument();
    expect(useCartStore.getState().items[0]?.quantity).toBe(2);
  });

  it('decreases quantity in the rendered cart when the decrease button is clicked', async () => {
    const user = userEvent.setup();
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(productA);
    updateQuantity(productA.id, 2);
    render(<Cart />);

    const firstItem = screen.getByText(productA.title).closest('li');
    expect(firstItem).not.toBeNull();

    await user.click(
      within(firstItem as HTMLLIElement).getByRole('button', {
        name: `Decrease quantity of ${productA.title}`,
      }),
    );

    expect(within(firstItem as HTMLLIElement).getByText('1')).toBeInTheDocument();
    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });
});

describe('Cart item removal', () => {
  it('removes a product when its Remove button is clicked', async () => {
    const user = userEvent.setup();
    useCartStore.getState().addItem(productA);
    render(<Cart />);

    const firstItem = screen.getByText(productA.title).closest('li');
    expect(firstItem).not.toBeNull();
    await user.click(
      within(firstItem as HTMLLIElement).getByRole('button', {
        name: 'Remove',
      }),
    );

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([]);
  });
});
