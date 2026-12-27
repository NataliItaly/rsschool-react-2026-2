import Star from '../Star/Star';
import './rating.css';

export interface RatingProps {
  rate: number;
}

const starsQuantity: number = 5;

export default function Rating({ rate }: RatingProps) {
  const currentRating = Array.from({ length: starsQuantity }, (_, i) => (
    <li key={i}>
      <Star isFull={i < rate} isHalf={rate >= i + 0.5 && rate < i + 1} />
    </li>
  ));
  return <ul className="rating">{currentRating}</ul>;
}
