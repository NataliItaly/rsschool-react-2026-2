import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchProducts } from '../services/productsApi';
import type { Product } from '../types/product';
import useProducts from './useProducts';

vi.mock('../services/productsApi', () => ({
  fetchProducts: vi.fn(),
}));

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product used for hook tests.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4, count: 10 },
};

function createDeferred<T>() {
  let reject: (reason?: unknown) => void = () => {};
  const promise = new Promise<T>((_resolve, rejectPromise) => {
    reject = rejectPromise;
  });

  return { promise, reject };
}

afterEach(() => {
  vi.resetAllMocks();
});

describe('useProducts initial state', () => {
  it('starts in a loading state with no products or error', () => {
    vi.mocked(fetchProducts).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useProducts());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it('returns loaded products and clears the loading state', async () => {
    vi.mocked(fetchProducts).mockResolvedValue([product]);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.products).toEqual([product]);
    expect(result.current.error).toBeNull();
  });
});

describe('useProducts request results', () => {
  it('keeps an empty product list when the response is empty', async () => {
    vi.mocked(fetchProducts).mockResolvedValue([]);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it('sets the error when the request fails with an HTTP error', async () => {
    vi.mocked(fetchProducts).mockRejectedValue(new Error('Failed to fetch products: 503'));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.error).toBe('Failed to fetch products: 503');
  });

  it('sets the error when the network request fails', async () => {
    vi.mocked(fetchProducts).mockRejectedValue(new Error('Network unavailable'));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.error).toBe('Network unavailable');
  });
});

describe('useProducts cleanup', () => {
  it('aborts the request on unmount without changing state for an AbortError', async () => {
    const deferredRequest = createDeferred<Product[]>();
    vi.mocked(fetchProducts).mockReturnValue(deferredRequest.promise);

    const { result, unmount } = renderHook(() => useProducts());
    const requestSignal = vi.mocked(fetchProducts).mock.calls[0]?.[0];

    unmount();

    expect(requestSignal?.aborted).toBe(true);

    await act(async () => {
      deferredRequest.reject(new DOMException('The operation was aborted.', 'AbortError'));
      await deferredRequest.promise.catch(() => null);
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBeNull();
    expect(result.current.products).toEqual([]);
  });
});
