import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaFileDownload } from 'react-icons/fa';
import resumePdf from '../assets/Anirban_Resumer_React.pdf';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Experience', to: 'experience' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <Link to="home" smooth={true} duration={500} className="logo-link">
            <span className="logo-text">
              anirban<span className="logo-dot"></span>
            </span>
          </Link>
        </div>

        <div className="desktop-menu">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              activeClass="active"
              className="nav-link"
              offset={-72}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <a
          href={resumePdf}
          download="Anirban_Sarkar_Resume.pdf"
          className="nav-resume-btn"
        >
          <FaFileDownload /> Resume
        </a>

        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={500}
                className="mobile-link"
                onClick={() => setIsOpen(false)}
                offset={-72}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={resumePdf}
              download="Anirban_Sarkar_Resume.pdf"
              className="mobile-link"
              style={{ color: 'var(--accent-violet)' }}
            >
              <FaFileDownload style={{ marginRight: '0.5rem' }} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
