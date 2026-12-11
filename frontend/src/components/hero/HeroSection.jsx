import { Link } from 'react-router-dom';
import PalakkadPass from './PalakkadPass.jsx';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="container home-hero" aria-labelledby="home-title">
      <div className="home-hero__copy">
        <h1 id="home-title" className="home-hero__title">
          <span>Build, pitch and</span>{' '}<span>meet founders.</span>
        </h1>
        <p className="home-hero__intro">
          Explore IIT Palakkad’s hackathons, pitch competitions, workshops and startup showcases.
        </p>
        <div className="home-hero__actions">
          <Link className="button button--primary" to="/events">Explore events</Link>
          <Link className="text-link home-hero__team" to="/team">
            Meet the team <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <PalakkadPass />
    </section>
  );
}
