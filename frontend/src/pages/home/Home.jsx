import { Link } from 'react-router-dom';
import EventCard from '../../components/events/EventCard.jsx';
import HeroSection from '../../components/hero/HeroSection.jsx';
import PhotoFrame from '../../components/shared/PhotoFrame.jsx';
import UserCard from '../../components/team/UserCard.jsx';
import { leadership } from '../../components/team/teamGroups.js';
import { featuredProgrammes, getEventEditions } from '../../data/events.js';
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

      <section className="home-about" id="about" tabIndex={-1} aria-labelledby="home-about-heading">
        <div className="container home-split">
          <div>
            <h2 id="home-about-heading">About E-Cell</h2>
            <p>The Entrepreneurship Cell at IIT Palakkad brings students together to explore entrepreneurship. Through workshops, pitch competitions and showcases, students can work with teammates, test ideas and learn from people who are building ventures.</p>
            <Link className="text-link" to="/contact">Get in touch <span aria-hidden="true">→</span></Link>
          </div>
          <PhotoFrame ratio="16 / 9" placeholder="Wide daylight view of IIT Palakkad campus and the surrounding hills" />
        </div>
      </section>

      <section className="container home-campus home-split" aria-labelledby="home-campus-heading">
        <PhotoFrame ratio="16 / 9" placeholder="Candid photo of IIT Palakkad students working on a prototype or preparing a pitch" />
        <div>
          <h2 id="home-campus-heading">From campus</h2>
          <p>In the Technical Hackathon, teams work against a 48-hour clock to turn a challenge into a working prototype.</p>
          <Link className="text-link" to="/events/technical-hackathon">Explore the hackathon <span aria-hidden="true">→</span></Link>
        </div>
      </section>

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
