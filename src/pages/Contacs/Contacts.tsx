import { Link } from 'react-router-dom';
import './contacts.css';

export default function Contacts() {
  return (
    <div className="contacts">
      <h2 className="contacts__title">Contacts</h2>
      <a
        href="https://nataliitaly.github.io/rsschool-cv/"
        target="_blank"
        rel="noopener noreferrer"
        className="contacts__link"
      >
        My CV
      </a>
      <Link to="/" className="about__link--main">
        Back to Main
      </Link>
    </div>
  );
}
