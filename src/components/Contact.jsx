import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaEnvelope, FaLinkedin, FaPhone, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const { profile } = resumeData;

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <FaPaperPlane style={{ fontSize: '0.7rem' }} /> Contact
          </span>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          className="contact-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="contact-text">
            I am currently looking for new opportunities. Whether you have a question,
            a project idea, or just want to say hi — I'll try my best to get back to you!
          </p>

          <a
            href={`mailto:${profile.contact.email}`}
            className="contact-cta-btn"
          >
            <FaEnvelope /> Say Hello
          </a>

          <div className="contact-cards">
            <a
              href={`mailto:${profile.contact.email}`}
              className="contact-card"
            >
              <div className="contact-card-icon email-icon">
                <FaEnvelope />
              </div>
              <h3>Email</h3>
              <span>{profile.contact.email}</span>
            </a>

            <a
              href={`https://${profile.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-card-icon linkedin-icon">
                <FaLinkedin />
              </div>
              <h3>LinkedIn</h3>
              <span>Anirban Sarkar</span>
            </a>

            <a
              href={`tel:${profile.contact.phone}`}
              className="contact-card"
            >
              <div className="contact-card-icon phone-icon">
                <FaPhone />
              </div>
              <h3>Phone</h3>
              <span>{profile.contact.phone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
