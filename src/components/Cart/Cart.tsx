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
      <ul className="cart__list">
        {items.map((item) => (
          <li className="cart__item" key={item.id}>
            <img className="cart__item-img" src={item.image} alt={item.title} />
            <span className="cart__item-title">{item.title}</span>
            <span className="cart__item-price">{item.price} €</span>

            <button
              className="cart__item-btn cart__item-btn--quantity"
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.title}`}
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              className="cart__item-btn cart__item-btn--quantity"
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
            >
              +
            </button>

            <button className="cart__item-btn" type="button" onClick={() => removeItem(item.id)}>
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
