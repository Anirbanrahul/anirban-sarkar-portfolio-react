import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaRocket } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const { work_experience } = resumeData;

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <FaRocket style={{ fontSize: '0.7rem' }} /> Career
          </span>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            A journey of building impactful products and growing as an engineer
          </p>
        </motion.div>

        <div className="timeline">
          {work_experience.map((exp, index) => (
            <motion.div
              className="timeline-item"
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="role-header">
                  <h3>{exp.role}</h3>
                  <span className="company-name">
                    <FaBriefcase className="icon-sm" /> {exp.company}
                  </span>
                </div>

                <div className="role-meta">
                  <span className="role-meta-item">
                    <FaCalendarAlt className="icon-sm" /> {exp.duration}
                  </span>
                  <span className="role-meta-item">
                    <FaMapMarkerAlt className="icon-sm" /> {exp.location}
                  </span>
                </div>

                <div className="tech-badges">
                  {exp.tech_stack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="achievements">
                  {exp.key_achievements.map((achievement, i) => (
                    <div key={i} className="achievement-item">
                      <div className="achievement-bullet"></div>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
