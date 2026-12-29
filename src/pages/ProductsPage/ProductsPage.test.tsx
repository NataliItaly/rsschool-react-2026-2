import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import useProducts from '../../hooks/useProducts';
import type { Product } from '../../types/product';
import ProductsPage from './ProductsPage';

vi.mock('../../hooks/useProducts', () => ({
  default: vi.fn(),
}));

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product used for page tests.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4, count: 10 },
};

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('ProductsPage request states', () => {
  it('shows a loading message while products are loading', () => {
    vi.mocked(useProducts).mockReturnValue({
      products: [],
      isLoading: true,
      error: null,
    });

    render(<ProductsPage />);

    expect(screen.getByText('Loading products...')).toBeInTheDocument();
  });

  it('shows an error message when loading products fails', () => {
    vi.mocked(useProducts).mockReturnValue({
      products: [],
      isLoading: false,
      error: 'Network unavailable',
    });

    render(<ProductsPage />);

    expect(screen.getByText('Error: Network unavailable')).toBeInTheDocument();
  });
});

describe('ProductsPage catalog', () => {
  it('renders the product catalog after loading succeeds', () => {
    vi.mocked(useProducts).mockReturnValue({
      products: [product],
      isLoading: false,
      error: null,
    });

    render(<ProductsPage />);

    expect(screen.getByRole('heading', { name: product.title })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: product.title })).toBeInTheDocument();
  });

  it('renders an empty catalog when loading succeeds without products', () => {
    vi.mocked(useProducts).mockReturnValue({
      products: [],
      isLoading: false,
      error: null,
    });

    render(<ProductsPage />);

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});
