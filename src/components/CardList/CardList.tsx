import { useNavigate, useSearchParams } from 'react-router-dom';
import Card, { type CardItem } from '../Card/Card';
import './list.css';

type CardListProps = {
  readonly items: CardItem[];
};

export default function CardList({ items }: CardListProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function openDetails(id: string | number) {
    const params = new URLSearchParams(searchParams);
    params.set('details', String(id));
    console.log(params);
    navigate({
      pathname: '/',
      search: params.toString(),
    });
  }

  return (
    <ul className="list">
      {items.map((item: CardItem) => (
        <Card key={item.id} item={item} onClick={() => openDetails(item.id)} />
      ))}
    </ul>
  );
}
