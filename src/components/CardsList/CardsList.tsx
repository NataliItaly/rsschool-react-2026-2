import Card from '../Card/Card';
import type { Product } from '../../types/product';
import './cardList.css';

export interface CardsListProps {
  products: Product[];
}

export default function CardsList({ products }: CardsListProps) {
  return (
    <ul className="list">
      {products.map((product) => (
        <Card product={product} key={product.id} />
      ))}
    </ul>
  );
}
