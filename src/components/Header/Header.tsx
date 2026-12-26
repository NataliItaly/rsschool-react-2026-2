import './header.css';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <h2 className="header__title">Rick and Morty App</h2>
      <Link className="header__link header__link--about" to="/about">
        About
      </Link>
      <Link className="header__link" to="/contacts">
        Contacts
      </Link>
    </header>
  );
}
