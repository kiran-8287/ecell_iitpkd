import { Link } from 'react-router-dom';
import ecellLogo from '../../assets/branding/ecell-logo.png';
import instagram from '../../assets/icons/instagram.svg';
import linkedin from '../../assets/icons/linkedin.svg';
import x from '../../assets/icons/x.svg';
import youtube from '../../assets/icons/youtube.svg';
import { campusAddress, contactEmail } from '../../pages/contact/contactDetails.js';
import './Footer.css';

const socialLinks = [
  { label: 'Instagram', icon: instagram, url: 'https://www.instagram.com/ecell_iitpkd' },
  { label: 'LinkedIn', icon: linkedin, url: 'https://www.linkedin.com/company/ecell-iitpkd/' },
  { label: 'X', icon: x, url: 'https://x.com/E_Cell_IITPKD' },
  { label: 'YouTube', icon: youtube, url: 'https://www.youtube.com/channel/UCMBYD5neK0bhsYHuios9KPw' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <Link to="/" className="site-footer__brand">
              <img src={ecellLogo} alt="" width="44" height="44" />
              <span>E-Cell IIT Palakkad</span>
            </Link>
            <ul className="site-footer__social" aria-label="Social media">
              {socialLinks.map(({ label, icon, url }) => (
                <li key={label}>
                  <a href={url} aria-label={label} target="_blank" rel="noopener noreferrer">
                    <img src={icon} alt="" width="18" height="18" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              <li><Link to="/#about">About</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/team">Team</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <section aria-labelledby="footer-contact-heading">
            <h2 className="site-footer__heading" id="footer-contact-heading">Contact</h2>
            <address>
              {campusAddress.map(line => <span key={line}>{line}</span>)}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </address>
          </section>
        </div>
        <p className="site-footer__credit">© {new Date().getFullYear()} E-Cell IIT Palakkad</p>
      </div>
    </footer>
  );
}
