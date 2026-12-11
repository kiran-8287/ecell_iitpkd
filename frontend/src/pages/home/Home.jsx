import { Link } from 'react-router-dom';
import EventCard from '../../components/events/EventCard.jsx';
import HeroSection from '../../components/hero/HeroSection.jsx';
import UserCard from '../../components/team/UserCard.jsx';
import { leadership } from '../../components/team/teamGroups.js';
import { featuredProgrammes, getEventEditions } from '../../data/events.js';
import About from '../about/About.jsx';
import './Home.css';

function Home() {
  const nextEdition = getEventEditions().upcoming[0];
  const featured = featuredProgrammes
    .filter(programme => programme.slug !== nextEdition?.programme.slug)
    .map(programme => ({ programme }));
  if (nextEdition) featured.unshift(nextEdition);

  return (
    <>
      <HeroSection />

      <section className="container home-events" aria-labelledby="home-events-heading">
        <div className="section-heading">
          <h2 id="home-events-heading">Events and programmes</h2>
          <Link className="text-link" to="/events">View all events <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-events__grid">
          {featured.slice(0, 3).map(({ programme, edition }) => (
            <EventCard key={programme.slug} programme={programme} edition={edition} />
          ))}
        </div>
      </section>

      <About />

      <section className="container home-team" aria-labelledby="home-team-heading">
        <div className="section-heading">
          <h2 id="home-team-heading">Meet the team</h2>
          <Link className="text-link" to="/team">View the full team <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-team__grid">
          {leadership.map(member => <UserCard key={member.name} {...member} />)}
        </div>
      </section>
    </>
  );
}

export default Home;
