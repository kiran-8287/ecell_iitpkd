import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import About from './pages/about/About.jsx';
import Home from './pages/home/Home.jsx';

const AllEvents = lazy(() => import('./pages/events/AllEvents.jsx'));
const EventDetail = lazy(() => import('./pages/events/EventDetail.jsx'));
const Team = lazy(() => import('./pages/team/Team.jsx'));
const Contacts = lazy(() => import('./pages/contact/Contacts.jsx'));

const siteName = 'E-Cell IIT Palakkad';
const pageNames = { '/': '', '/about': 'About', '/events': 'Events', '/team': 'Team', '/contact': 'Contact' };

function legacyDestination({ pathname, search, hash }) {
  if (pathname !== '/' || (hash !== '#about' && !hash.startsWith('#/'))) return null;

  const { origin } = window.location;
  try {
    const target = new URL(hash === '#about' ? '/about' : hash.slice(1), origin);
    if (target.origin !== origin || target.pathname.startsWith('//')) return null;

    const aboutSection = target.pathname === '/' && target.hash === '#about';
    const path = aboutSection ? '/about' : target.pathname;
    return `${path}${target.search || search}`;
  } catch {
    return null;
  }
}

function EventsAlias() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: '/events', search }} replace />;
}

function NotFound() {
  return (
    <section className="container not-found">
      <h1>Page not found</h1>
      <p>Choose one of these pages to continue exploring E-Cell.</p>
      <div className="not-found__actions">
        <Link className="button button--primary" to="/">Back to home</Link>
        <Link className="text-link" to="/events">Explore events</Link>
      </div>
    </section>
  );
}

function App() {
  const location = useLocation();
  const { pathname } = location;
  const legacyPath = legacyDestination(location);
  const main = useRef(null);
  const previous = useRef(null);

  useLayoutEffect(() => {
    const route = pathname.toLowerCase().replace(/\/$/, '') || '/';
    if (legacyPath || route === '/allevents') return;

    const name = pageNames[route] ?? (route.startsWith('/events/') ? 'Events' : 'Page not found');
    document.title = name ? `${name} | ${siteName}` : siteName;

    if (previous.current !== route) {
      window.scrollTo(0, 0);
      if (previous.current) main.current?.focus({ preventScroll: true });
    }

    previous.current = route;
  }, [pathname, legacyPath]);

  function skipToContent(event) {
    event.preventDefault();
    main.current?.focus({ preventScroll: true });
    main.current?.scrollIntoView();
  }

  if (legacyPath) return <Navigate to={legacyPath} replace />;

  return (
    <>
      <a className="skip-link button button--primary" href="#main-content" onClick={skipToContent}>Skip to content</a>
      <Navbar />
      <main id="main-content" className="site-main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="container page-loading" role="status">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About standalone />} />
            <Route path="/events" element={<AllEvents />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/allevents" element={<EventsAlias />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
