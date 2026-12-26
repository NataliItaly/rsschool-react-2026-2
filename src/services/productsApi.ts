import type { Product } from '../types/product';

const API_URL = 'https://fakestoreapi.com';

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return (await response.json()) as Product[];
}

export async function fetchProductById(id: number, signal?: AbortSignal): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`);
  }

  return (await response.json()) as Product;
}
