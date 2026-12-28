import useCartStore from '../../store/cartStore';
import './cart.css';

export default function Cart() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  if (items.length === 0) {
    return (
      <section className="cart">
        <p className="cart__empty">Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Cart</h2>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span>{item.title}</span>
            <span>{item.price} €</span>

            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.title}`}
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
            >
              +
            </button>

            <button type="button" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="cart__total-count">
        Total: {items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)} €
      </p>
    </section>
  );
}
