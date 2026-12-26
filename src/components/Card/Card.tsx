import './card.css';

export interface CardItem {
  id: string | number;
  name: string;
  description?: string;
  gender?: string;
  image?: string;
  species?: string;
  status?: string;
  location?: { name: string };
}

type CardProps = {
  readonly item: CardItem;
  readonly onClick?: () => void;
};

export default function Card({ item, onClick }: CardProps) {
  return (
    <button tabIndex={0} className="card" onClick={onClick}>
      <h4 className="card__title">
        Name <b className="card__name">{item.name}</b>
      </h4>
      <div className="card__img-wrapper">
        {item.image ? <img className="card__img" src={item.image} alt={item.name} /> : null}
      </div>
      <p>
        Gender{' '}
        <b
          className={
            item.gender === 'Male'
              ? 'card__gender--male'
              : item.gender === 'Female'
                ? 'card__gender--female'
                : 'card__gender--unknown'
          }
        >
          {item.gender}
        </b>
      </p>
      <p>
        Species{' '}
        <b className={item.species === 'Human' ? 'card__species--human' : 'card__species--other'}>
          {item.species}
        </b>
      </p>
    </button>
  );
}
