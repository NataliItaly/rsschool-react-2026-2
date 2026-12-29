import { Link } from 'react-router-dom';
import CartSummary from '../CartSummary/CartSummary';
import ThemeSwitch from '../ThemeSwitch/ThemeSwitch';

export default function Header() {
  return (
    <header>
      <Link className="logo" to="/">
        Fake Store
      </Link>
      <ThemeSwitch />
      <CartSummary />
    </header>
  );
}
