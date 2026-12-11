import { Link, useSearchParams } from 'react-router-dom';
import EventCard from '../../components/events/EventCard.jsx';
import { getEventEditions, programmes } from '../../data/events.js';
import './AllEvents.css';

const views = [
  { key: 'programmes', title: 'Programmes', path: '/events' },
  { key: 'upcoming', title: 'Upcoming', path: '/events?view=upcoming', empty: 'No upcoming events have been announced.' },
  { key: 'past', title: 'Past', path: '/events?view=past', empty: 'No past editions have been published yet.' },
];

export default function AllEvents() {
  const [searchParams] = useSearchParams();
  const view = views.find(({ key }) => key === searchParams.get('view')) ?? views[0];
  const entries = view.key === 'programmes'
    ? programmes.map((programme) => ({ programme }))
    : getEventEditions()[view.key];

  return (
    <div className="container events-page">
      <header className="page-heading">
        <h1>Events and programmes</h1>
        <p>Explore pitch competitions, hackathons, workshops and other E-Cell activities at IIT Palakkad.</p>
      </header>

      <nav className="events-views" aria-label="Event views">
        {views.map(({ key, title, path }) => (
          <Link to={path} key={key} aria-current={view.key === key ? 'page' : undefined}>
            {title}
          </Link>
        ))}
      </nav>

      <section aria-label={view.title} className="events-results">
        {entries.length > 0 ? (
          <div className="programme-grid">
            {entries.map(({ programme, edition }) => (
              <EventCard
                key={edition ? `${programme.slug}/${edition.slug}` : programme.slug}
                programme={programme}
                edition={edition}
                heading="h2"
              />
            ))}
          </div>
        ) : (
          <div className="events-empty">
            <h2>{view.empty}</h2>
            <Link to="/events" className="text-link">Browse programmes <span aria-hidden="true">→</span></Link>
          </div>
        )}
      </section>
    </div>
  );
}
