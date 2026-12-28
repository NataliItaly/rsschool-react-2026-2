import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchProductById, fetchProducts } from './productsApi';
import type { Product } from '../types/product';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product used for API tests.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4, count: 10 },
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('fetchProducts', () => {
  it('returns the products from a successful response', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(JSON.stringify([product]), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchProducts()).resolves.toEqual([product]);
    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products', {
      signal: undefined,
    });
  });

  it('throws an error for an unsuccessful HTTP response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 })),
    );

    await expect(fetchProducts()).rejects.toThrow('Failed to fetch products: 503');
  });

  it('rejects when the network request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>().mockRejectedValue(new Error('Network unavailable')),
    );

    await expect(fetchProducts()).rejects.toThrow('Network unavailable');
  });

  it('forwards the optional AbortSignal to fetch', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(JSON.stringify([product]), { status: 200 }));
    const controller = new AbortController();
    vi.stubGlobal('fetch', fetchMock);

    await fetchProducts(controller.signal);

    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products', {
      signal: controller.signal,
    });
  });
});

describe('fetchProductById', () => {
  it('returns one product from a successful response', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(JSON.stringify(product), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchProductById(product.id)).resolves.toEqual(product);
    expect(fetchMock).toHaveBeenCalledWith(`https://fakestoreapi.com/products/${product.id}`, {
      signal: undefined,
    });
  });

  it('throws an error for an unsuccessful HTTP response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 404 })),
    );

    await expect(fetchProductById(product.id)).rejects.toThrow('Failed to fetch product: 404');
  });
});
