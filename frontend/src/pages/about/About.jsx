import { Link } from 'react-router-dom';
import campusPhoto from '../../assets/campus_pics/6.jpeg';
import PhotoFrame from '../../components/shared/PhotoFrame.jsx';
import './About.css';

const surgeSupport = [
  { title: 'Build a Team', description: 'Connect with coders, designers, and doers.' },
  { title: 'Get Mentorship', description: 'Guidance from industry pros, professors, and alumni.' },
  { title: 'Develop an MVP', description: 'Shape your idea into a working prototype.' },
  { title: 'Pitch to Investors', description: 'Gain access to funding and incubation.' },
];

export default function About({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section className={`about${standalone ? ' about--page' : ''}`} aria-labelledby="about-heading">
      <div className="container about__layout">
        <div className="about__intro">
          <Heading id="about-heading">About E-Cell</Heading>
          <p className="about__lead">One Powerful Idea Can Change the World. Your Journey Starts Here.</p>
          <p>The Entrepreneurship Cell (E-Cell) at IIT Palakkad is where ideas find direction, ambition meets opportunity, and innovation takes its first step toward reality.</p>
          {standalone ? (
            <>
              <p>At the core is <strong>SURGE</strong> (Startup Upscaling and Resource Growth Engine), a dynamic team of students, faculty, alumni, and experts dedicated to turning ideas into startups.</p>
              <div className="about__actions">
                <Link className="button button--primary" to="/events">Explore events</Link>
                <Link className="text-link" to="/contact">Get in touch <span aria-hidden="true">→</span></Link>
              </div>
            </>
          ) : (
            <>
              <p>Through <strong>SURGE</strong>, students can find teammates and mentors, build a prototype, and prepare to pitch.</p>
              <Link className="text-link" to="/about">More about E-Cell <span aria-hidden="true">→</span></Link>
            </>
          )}
        </div>
        <PhotoFrame
          src={campusPhoto}
          alt="Dr. A. P. J. Abdul Kalam Block at IIT Palakkad at sunset"
          ratio="16 / 9"
          loading={standalone ? 'eager' : 'lazy'}
        />
      </div>

      {standalone && (
        <>
          <section className="container about__support" aria-labelledby="about-support-heading">
            <h2 id="about-support-heading">How SURGE can help</h2>
            <ul className="about__support-grid" role="list">
              {surgeSupport.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="container about__vision" aria-labelledby="about-vision-heading">
            <h2 id="about-vision-heading">Our Vision</h2>
            <p>The Entrepreneurship Cell of IIT Palakkad envisions building a thriving entrepreneurial ecosystem within the institute. We aspire to empower students to think beyond the ordinary, challenge the status quo, and turn their ideas into ventures that create meaningful impact.</p>
          </section>
        </>
      )}
    </section>
  );
}
