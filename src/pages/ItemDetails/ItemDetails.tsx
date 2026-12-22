import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { CardItem } from '../../components/Card/Card';
import './itemDetails.css';

export default function ItemDetails() {
  const [searchParams] = useSearchParams();

  const id = searchParams.get('details');
  const [character, setCharacter] = React.useState<CardItem | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!id) return;

    async function load() {
      setLoading(true);

      const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);

      const data = await res.json();

      setCharacter(data);
      setLoading(false);
    }

    load();
  }, [id]);

  if (!id) {
    return null;
  }

  if (loading) {
    return <p className="loading">Loading details...</p>;
  }

  if (!character) {
    return <p>No character</p>;
  }

  return (
    <div className="item-details">
      <h2 className="item-details__title">{character.name}</h2>
      <img className="item-details__img" src={character.image} alt={character.name} />
      <p>
        Gender:{' '}
        <b
          className={`item-details__gender text-lg
            ${
              character.gender === 'Male'
                ? 'item-details__gender--male'
                : character.gender === 'Female'
                  ? 'item-details__gender--female'
                  : 'item-details__gender--other'
            }`}
        >
          {character.gender}
        </b>
      </p>
      <p>
        Species:{' '}
        <b
          className={`item-details__species
            ${character.species === 'Human' ? 'item-details__species--human' : 'item-details__species--other-species'}`}
        >
          {character.species}
        </b>
      </p>
      <p>
        Status:{' '}
        <b
          className={`item-details__status ${character.status === 'alive' ? 'item-details__status--alive' : 'item-details__status--dead'}`}
        >
          {character.status}
        </b>
      </p>
      <p className="item-details__location">
        Location:{' '}
        <b className="item-details__location">
          {character?.location?.name ? character.location.name.split(' ')[0] : 'Unknown location'}
        </b>
      </p>
    </div>
  );
}
