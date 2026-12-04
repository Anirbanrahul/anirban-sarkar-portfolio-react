import { Link } from 'react-scroll';
import { FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { resumeData } from '../data/resume';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  const { profile } = resumeData;

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Experience', to: 'experience' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-left">
            <span className="footer-logo">anirban.</span>
            <span className="footer-copy">
              © {year} Anirban Sarkar. All rights reserved.
            </span>
          </div>

          <div className="footer-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-72}
                className="footer-link"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="footer-right">
            <a
              href={`https://${profile.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="footer-social"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-badge">
          Built with <FaHeart className="heart" /> using React
        </div>
      </div>
    </footer>
  );
};

export default Footer;
