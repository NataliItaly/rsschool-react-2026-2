import './header.css';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header p-4 border-b border-gray-300">
      <Link className="header__link" to="/about">
        About
      </Link>
      <h2 className="header__title text-center text-indigo-800 text-4xl font-bold text-shadow-xs text-shadow-pink-500">
        Rick and Morty App
      </h2>
    </header>
  );
}
