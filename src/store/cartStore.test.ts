import useCartStore from './cartStore';
import type { CartItem, Product } from '../types/product';

const productA: Product = {
  id: 1,
  title: 'Test product',
  price: 12.5,
  description: 'A product used for persistence testing.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4, count: 10 },
};

const productB: Product = {
  id: 2,
  title: 'Another product',
  price: 8,
  description: 'Another product for cart behavior tests.',
  category: 'test',
  image: 'https://example.com/another-product.png',
  rating: { rate: 3.5, count: 5 },
};

const savedCartItem: CartItem = {
  ...productA,
  quantity: 2,
};

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('cart store initial state', () => {
  it('starts with an empty cart', () => {
    expect(useCartStore.getState().items).toEqual([]);
  });
});

describe('adding cart items', () => {
  it('adds a product with quantity one', () => {
    useCartStore.getState().addItem(productA);

    expect(useCartStore.getState().items).toEqual([{ ...productA, quantity: 1 }]);
  });

  it('increments quantity instead of adding a duplicate product', () => {
    const { addItem } = useCartStore.getState();

    addItem(productA);
    addItem(productA);

    expect(useCartStore.getState().items).toEqual([{ ...productA, quantity: 2 }]);
  });

  it('adds a different product as another cart item', () => {
    const { addItem } = useCartStore.getState();

    addItem(productA);
    addItem(productB);

    expect(useCartStore.getState().items).toEqual([
      { ...productA, quantity: 1 },
      { ...productB, quantity: 1 },
    ]);
  });
});

describe('updating cart items', () => {
  it('removes only the product with the requested ID', () => {
    const { addItem, removeItem } = useCartStore.getState();

    addItem(productA);
    addItem(productB);
    removeItem(productA.id);

    expect(useCartStore.getState().items).toEqual([{ ...productB, quantity: 1 }]);
  });

  it('updates the quantity of the requested product', () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem(productA);
    updateQuantity(productA.id, 4);

    expect(useCartStore.getState().items).toEqual([{ ...productA, quantity: 4 }]);
  });

  it('removes a product when its quantity is set to zero', () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem(productA);
    updateQuantity(productA.id, 0);

    expect(useCartStore.getState().items).toEqual([]);
  });

  it('removes a product when its quantity is set below zero', () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem(productA);
    updateQuantity(productA.id, -1);

    expect(useCartStore.getState().items).toEqual([]);
  });

  it('keeps existing products unchanged when updating an unknown ID', () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem(productA);
    const itemsBeforeUpdate = useCartStore.getState().items;
    updateQuantity(999, 3);

    expect(useCartStore.getState().items).toEqual(itemsBeforeUpdate);
  });
});

describe('cart persistence', () => {
  it('persists cart changes and rehydrates them from localStorage', async () => {
    useCartStore.getState().addItem(productA);
    const persistedCart = localStorage.getItem('cart-storage');

    expect(persistedCart).toContain(productA.title);

    useCartStore.setState({ items: [] });
    localStorage.setItem('cart-storage', persistedCart ?? '');
    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual([{ ...productA, quantity: 1 }]);
    expect(typeof useCartStore.getState().addItem).toBe('function');
    expect(typeof useCartStore.getState().removeItem).toBe('function');
    expect(typeof useCartStore.getState().updateQuantity).toBe('function');
  });

  it('rehydrates saved cart items from localStorage', async () => {
    localStorage.setItem(
      'cart-storage',
      JSON.stringify({ state: { items: [savedCartItem] }, version: 0 }),
    );

    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual([savedCartItem]);
  });
});
