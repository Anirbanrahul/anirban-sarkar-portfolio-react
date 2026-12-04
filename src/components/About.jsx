import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaGraduationCap, FaTrophy, FaMapMarkerAlt, FaEnvelope, FaBriefcase, FaCode } from 'react-icons/fa';
import './About.css';

const About = () => {
  const { profile, education, awards } = resumeData;

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.6 },
  };

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div className="section-header" {...fadeUp}>
          <span className="section-label">
            <FaCode style={{ fontSize: '0.7rem' }} /> About Me
          </span>
          <h2 className="section-title">Crafting Seamless Digital Experiences</h2>
          <p className="section-subtitle">
            Passionate about turning complex problems into elegant, performant interfaces.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="about-description">
              {profile.summary}
            </p>
            <p className="about-description">
              As a <strong>{profile.title}</strong>, I specialize in building high-performance web applications.
              My experience spans across the full stack, with a deep focus on the frontend ecosystem including
              React, Redux, and modern CSS frameworks.
            </p>

            <div className="info-chips">
              <div className="info-chip">
                <FaMapMarkerAlt className="chip-icon" />
                India
              </div>
              <div className="info-chip">
                <FaEnvelope className="chip-icon" />
                {profile.contact.email}
              </div>
              <div className="info-chip">
                <FaBriefcase className="chip-icon" />
                Open to opportunities
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-cards-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="about-card">
              <div className="about-card-icon">
                <FaGraduationCap />
              </div>
              <h3>Education</h3>
              <p>{education.degree}</p>
              <p style={{ marginTop: '0.25rem' }}>
                {education.institution} · {education.year}
              </p>
            </div>

            {awards.map((award, index) => (
              <div className="about-card award-card" key={index}>
                <div className="about-card-icon">
                  <FaTrophy />
                </div>
                <h3>{award.title}</h3>
                <p>{award.description}</p>
                <span className="highlight-value">{award.year}</span>
              </div>
            ))}

            <div className="about-card">
              <div className="about-card-icon">
                <FaBriefcase />
              </div>
              <h3>Experience</h3>
              <p>Building scalable apps across multiple industries</p>
              <span className="highlight-value">5+ Years</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
