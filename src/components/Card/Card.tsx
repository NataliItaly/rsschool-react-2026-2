import type { Product } from '../../types/product';

export interface CardProps {
  product: Product;
}

export default function Card({ product }: CardProps) {
  return (
    <li className="list__item">
      <h2>{product.title}</h2>
      <p>€{product.price}</p>
    </li>
  );
}
