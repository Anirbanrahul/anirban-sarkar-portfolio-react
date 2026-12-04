import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaLinkedin, FaEnvelope, FaFileDownload, FaReact, FaHtml5, FaJs, FaCss3Alt, FaVuejs, FaNodeJs } from 'react-icons/fa';
import { SiRedux } from 'react-icons/si';
import resumePdf from '../assets/Anirban_Resumer_React.pdf';
import './Hero.css';

const Hero = () => {
  const { profile } = resumeData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Senior React Developer',
    'Full Stack Engineer',
    'UI/UX Enthusiast',
    'MERN Stack Expert',
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentRole) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(prev =>
        isDeleting
          ? currentRole.substring(0, prev.length - 1)
          : currentRole.substring(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const orbitIcons = [
    { icon: <FaReact color="#61DAFB" />, ring: 1, angle: 0 },
    { icon: <FaJs color="#F7DF1E" />, ring: 1, angle: 120 },
    { icon: <FaVuejs color="#42B883" />, ring: 1, angle: 240 },
    { icon: <SiRedux color="#764ABC" />, ring: 2, angle: 60 },
    { icon: <FaNodeJs color="#68A063" />, ring: 2, angle: 180 },
    { icon: <FaCss3Alt color="#264DE4" />, ring: 3, angle: 30 },
    { icon: <FaHtml5 color="#E44D26" />, ring: 3, angle: 150 },
  ];

  const getIconPosition = (ring, angle) => {
    const sizes = { 1: 200, 2: 160, 3: 120 };
    const radius = sizes[ring];
    const rad = (angle * Math.PI) / 180;
    return {
      top: `calc(50% + ${Math.sin(rad) * radius}px - 22px)`,
      left: `calc(50% + ${Math.cos(rad) * radius}px - 22px)`,
    };
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="greeting">
            <span className="wave">👋</span> Hello, I'm
          </div>

          <h1 className="hero-name">
            <span className="name-highlight">{profile.name}</span>
          </h1>

          <h2 className="hero-title">
            <span className="role-text">{displayText}</span>
            <span className="cursor-blink"></span>
          </h2>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-stats">
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Exp</div>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="stat-number">30%</div>
              <div className="stat-label">Perf Boost</div>
            </motion.div>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="stat-number">95%</div>
              <div className="stat-label">Satisfaction</div>
            </motion.div>
          </div>

          <div className="cta-buttons">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="btn btn-primary">
              <FaFileDownload /> Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              Let's Talk
            </a>
          </div>

          <div className="social-links">
            <a
              href={`https://${profile.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        >
          <div className="hero-orb-container">
            <div className="orbit-ring orbit-ring-1">
              {orbitIcons.filter(i => i.ring === 1).map((item, idx) => (
                <div
                  key={idx}
                  className="orbit-icon"
                  style={getIconPosition(item.ring, item.angle)}
                >
                  {item.icon}
                </div>
              ))}
            </div>
            <div className="orbit-ring orbit-ring-2">
              {orbitIcons.filter(i => i.ring === 2).map((item, idx) => (
                <div
                  key={idx}
                  className="orbit-icon orbit-icon-reverse"
                  style={getIconPosition(item.ring, item.angle)}
                >
                  {item.icon}
                </div>
              ))}
            </div>
            <div className="orbit-ring orbit-ring-3">
              {orbitIcons.filter(i => i.ring === 3).map((item, idx) => (
                <div
                  key={idx}
                  className="orbit-icon orbit-icon-slow"
                  style={getIconPosition(item.ring, item.angle)}
                >
                  {item.icon}
                </div>
              ))}
            </div>
            <div className="center-orb"></div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-dot"></div>
        </div>
        <span>scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
