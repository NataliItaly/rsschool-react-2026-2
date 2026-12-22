import Card, { type CardItem } from '../Card/Card';
import './list.css';

type CardListProps = {
  readonly items: CardItem[];
};

export default function CardList({ items }: CardListProps) {
  return (
    <ul className="list w-full flex flex-wrap justify-center gap-5 mb-8">
      {items.map((item: CardItem) => (
        <Card key={item.id} item={item} />
      ))}
    </ul>
  );
}
