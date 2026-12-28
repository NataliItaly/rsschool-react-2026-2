import { Link } from 'react-router-dom';
import CartSummary from '../CartSummary/CartSummary';

export default function Header() {
  return (
    <header>
      <Link className="logo" to="/">
        Fake Store
      </Link>
      <CartSummary />
    </header>
  );
}
