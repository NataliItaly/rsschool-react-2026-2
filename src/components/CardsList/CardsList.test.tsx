import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Product } from '../../types/product';
import CardsList from './CardsList';

const products: Product[] = [
  {
    id: 1,
    title: 'First product',
    price: 12.5,
    description: 'First product for list tests.',
    category: 'test',
    image: 'https://example.com/first-product.png',
    rating: { rate: 4, count: 10 },
  },
  {
    id: 2,
    title: 'Second product',
    price: 8,
    description: 'Second product for list tests.',
    category: 'test',
    image: 'https://example.com/second-product.png',
    rating: { rate: 3, count: 5 },
  },
];

describe('CardsList', () => {
  it('renders one card for every provided product', () => {
    const { container } = render(<CardsList products={products} />);

    const list = container.querySelector('ul.list');
    expect(list).not.toBeNull();
    const cards = list?.querySelectorAll(':scope > li.card');

    expect(cards).toHaveLength(products.length);
    expect(screen.getByRole('heading', { name: products[0].title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: products[1].title })).toBeInTheDocument();
  });

  it('renders an empty list when there are no products', () => {
    render(<CardsList products={[]} />);

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});
