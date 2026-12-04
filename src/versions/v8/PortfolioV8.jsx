import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaDownload, FaEnvelope, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';
import './PortfolioV8.css';

const PortfolioV8 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;

  return (
    <div className="v8-root">
      <div className="v8-container">
        <section className="v8-glass v8-hero">
          <h1 className="v8-h1">{profile.name}</h1>
          <p style={{ color: 'var(--v8-sky)', fontWeight: 600, margin: '0 0 14px' }}>{profile.title}</p>
          <p style={{ color: 'var(--v8-muted)', maxWidth: '68ch', margin: '0 auto' }}>{profile.summary}</p>
          <div className="v8-btns">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v8-btn primary">
              <FaDownload /> Download Resume
            </a>
            <a href={`mailto:${profile.contact.email}`} className="v8-btn">
              <FaEnvelope /> Email
            </a>
            <a href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`} className="v8-btn">
              <FaPhoneAlt /> {profile.contact.phone}
            </a>
            <a href={`https://${profile.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="v8-btn">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </section>

        <div className="v8-grid">
          {work_experience.map((job) => (
            <section key={job.company} className="v8-glass">
              <h2 style={{ margin: '0 0 4px', fontSize: '1.2rem' }}>{job.role} · {job.company}</h2>
              <div style={{ fontSize: '0.84rem', color: 'var(--v8-sky)' }}>{job.duration} · {job.location}</div>
              <div className="v8-pills">
                {job.tech_stack.map((t) => <span key={t} className="v8-pill">{t}</span>)}
              </div>
              <ul className="v8-list">
                {job.key_achievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </section>
          ))}
        </div>

        <section className="v8-glass">
          <h2 style={{ margin: '0 0 18px', fontSize: '1.3rem' }}>Skills &amp; AI Tooling</h2>
          <div className="v8-grid">
            {Object.entries(technical_skills).map(([cat, items]) => (
              <div key={cat}>
                <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', color: 'var(--v8-sky)', fontWeight: 600 }}>
                  {cat.replace(/_/g, ' ')}
                </div>
                <div className="v8-pills">
                  {items.map((s) => <span key={s} className="v8-pill">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="v8-grid">
          <section className="v8-glass">
            <h3 style={{ margin: '0 0 8px' }}>Education</h3>
            <p style={{ margin: 0, color: 'var(--v8-muted)' }}>{education.degree} — {education.institution} ({education.year})</p>
          </section>
          <section className="v8-glass">
            <h3 style={{ margin: '0 0 8px' }}>Awards</h3>
            {awards.map((a) => (
              <p key={a.title} style={{ margin: 0, color: 'var(--v8-muted)' }}>
                <strong>{a.title} ({a.year}):</strong> {a.description}
              </p>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};

export default PortfolioV8;
