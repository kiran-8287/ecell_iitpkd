const eventTimeZone = 'Asia/Kolkata';
const monthFormat = new Intl.DateTimeFormat('en-IN', { timeZone: eventTimeZone, month: 'short' });
const dayFormat = new Intl.DateTimeFormat('en-IN', { timeZone: eventTimeZone, day: '2-digit' });
const timeFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: eventTimeZone,
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

const events = [
  {
    id: 1,
    title: "Startup Weekend: Pitch Your Idea",
    date: new Date('2025-11-15T14:00:00+05:30'),
    location: "Main Auditorium",
    description: "Join us for a 48-hour hackathon to build the next unicorn.",
  },
  {
    id: 2,
    title: "Guest Speaker: CEO of TechFlow",
    date: new Date('2025-11-22T18:30:00+05:30'),
    location: "Seminar Hall B",
    description: "A deep dive into scaling SaaS products from 0 to 1M users.",
  },
  {
    id: 3,
    title: "Networking Mixer",
    date: new Date('2025-11-29T17:00:00+05:30'),
    location: "Student Lounge",
    description: "Coffee, snacks, and conversation with alumni founders.",
  }
];

function EventFeed() {
  const now = Date.now();
  const upcomingEvents = events.filter(({ date }) => date.getTime() > now);
  upcomingEvents.sort((first, second) => first.date - second.date);

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Upcoming Events</h2>
      <div style={styles.grid}>
        {upcomingEvents.length === 0 && <p>No upcoming events are scheduled.</p>}
        {upcomingEvents.map((event) => (
          <div key={event.id} style={styles.card}>
            <time dateTime={event.date.toISOString()} style={styles.dateBadge}>
              <span style={styles.month}>{monthFormat.format(event.date)}</span>
              <span style={styles.day}>{dayFormat.format(event.date)}</span>
            </time>
            <div style={styles.content}>
              <h3 style={styles.title}>{event.title}</h3>
              <p style={styles.meta}>
                🕒 {timeFormat.format(event.date)} IST • 📍 {event.location}
              </p>
              <p style={styles.description}>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles designed to float over your dark particle background
const styles = {
  container: {
    padding: '4rem 2rem',
    maxWidth: '1000px',
    margin: '0 auto',
    color: 'white',
    position: 'relative',
    zIndex: 2,
  },
  header: {
    fontSize: '2.5rem',
    marginBottom: '3rem',
    textAlign: 'center',
    borderBottom: '2px solid #38bdf8',
    display: 'inline-block',
    paddingBottom: '10px',
  },
  grid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    padding: '24px',
    transition: 'transform 0.2s ease, background 0.2s ease',
    cursor: 'default',
  },
  dateBadge: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0f172a',
    border: '1px solid #38bdf8',
    borderRadius: '12px',
    minWidth: '80px',
    height: '80px',
    marginRight: '24px',
    boxShadow: '0 4px 12px rgba(56, 189, 248, 0.2)',
  },
  month: {
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    color: '#38bdf8',
    fontWeight: 'bold',
  },
  day: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: 'white',
    lineHeight: '1',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: '1.5rem',
    margin: '0 0 8px 0',
    fontWeight: '600',
  },
  meta: {
    fontSize: '0.9rem',
    color: '#94a3b8',
    marginBottom: '12px',
  },
  description: {
    fontSize: '1rem',
    color: '#cbd5e1',
    marginBottom: '16px',
    lineHeight: '1.5',
  },
};

export default EventFeed;
