import type { Product } from '../../types/product';
import Rating from '../Rating/Rating';

export interface CardProps {
  product: Product;
}

export default function Card({ product }: CardProps) {
  return (
    <li className="list__item">
      <Rating rate={product.rating.rate} />
      <h2 className="list__title">{product.title}</h2>
      <img className="list__img" src={product.image} alt={product.title} />
      <p className="list__price">€{product.price}</p>
    </li>
  );
}
