import { Link } from 'react-router-dom';
import './about.css';

export default function About() {
  return (
    <div className="about">
      <div className="about__inner">
        <h2 className="visually-hidden">About</h2>
        <p className="about__info">
          <span>This App is made by a student of</span>
          <span className="about__course">RS School&rsquo;s course</span>
          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noopener noreferrer"
            className="about__link--course"
          >
            React 2026 Q2
          </a>
        </p>
        <a
          href="https://github.com/NataliItaly"
          target="_blank"
          rel="noopener noreferrer"
          className="about__link--github"
        >
          <img className="" src="/github.svg" alt="GitHub Profile" />
        </a>
        <a
          href="https://rs.school"
          target="_blank"
          rel="noopener noreferrer"
          className="about__link"
        >
          <img className="" src="/rss-logo.svg" alt="RS School logo" />
        </a>
        <Link to="/" className="about__link--main">
          Back to Main
        </Link>
      </div>
    </div>
  );
}
