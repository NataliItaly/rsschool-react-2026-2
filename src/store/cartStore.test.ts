import useCartStore from './cartStore';
import type { CartItem } from '../types/product';

const savedCartItem: CartItem = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product used for persistence testing.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4, count: 10 },
  quantity: 2,
};

describe('cart store persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
    localStorage.setItem(
      'cart-storage',
      JSON.stringify({ state: { items: [savedCartItem] }, version: 0 }),
    );
  });

  it('rehydrates cart items from localStorage and keeps store actions available', async () => {
    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual([savedCartItem]);
    expect(typeof useCartStore.getState().addItem).toBe('function');
    expect(typeof useCartStore.getState().removeItem).toBe('function');
    expect(typeof useCartStore.getState().updateQuantity).toBe('function');
  });
});
