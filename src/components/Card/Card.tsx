import type { Product } from '../../types/product';
import Rating from '../Rating/Rating';
import useCartStore from '../../store/cartStore';
import './card.css';

export interface CardProps {
  product: Product;
}

export default function Card({ product }: CardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <li className="list__item card">
      <Rating rate={product.rating.rate} />
      <h2 className="card__title">{product.title}</h2>
      <img className="card__img" src={product.image} alt={product.title} />
      <p className="card__price">€{product.price}</p>
      <button className="card__btn" type="button" onClick={() => addItem(product)}>
        Add to cart
      </button>
    </li>
  );
}
