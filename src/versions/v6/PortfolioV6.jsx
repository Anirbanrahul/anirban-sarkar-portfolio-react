import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaDownload, FaEnvelope, FaLinkedin } from 'react-icons/fa';
import './PortfolioV6.css';

const PortfolioV6 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;

  return (
    <div className="v6-root">
      <div className="v6-container">
        <section className="v6-hero">
          <div className="v6-tag">SYS // NEON_PORTFOLIO_V6</div>
          <h1 className="v6-h1">{profile.name}</h1>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--v6-cyan)', margin: '0 0 14px', fontSize: '0.9rem' }}>
            {profile.title}
          </p>
          <p style={{ color: 'var(--v6-muted)', maxWidth: '70ch', margin: 0 }}>{profile.summary}</p>
          <div className="v6-actions">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v6-btn primary">
              <FaDownload /> Download CV
            </a>
            <a href={`mailto:${profile.contact.email}`} className="v6-btn">
              <FaEnvelope /> {profile.contact.email}
            </a>
            <a href={`https://${profile.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="v6-btn">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </section>

        <div className="v6-grid">
          {work_experience.map((job) => (
            <section key={job.company} className="v6-card">
              <h2>{job.role} @ {job.company}</h2>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: 'var(--v6-cyan)', marginBottom: 12 }}>
                {job.duration} · {job.location}
              </div>
              <div className="v6-chips">
                {job.tech_stack.map((t) => <span key={t} className="v6-chip">{t}</span>)}
              </div>
              <ul className="v6-bullets">
                {job.key_achievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </section>
          ))}
        </div>

        <section className="v6-card">
          <h2>Technical_Arsenal</h2>
          <div className="v6-grid">
            {Object.entries(technical_skills).map(([cat, items]) => (
              <div key={cat}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: 'var(--v6-cyan)', marginBottom: 8, textTransform: 'uppercase' }}>
                  {cat.replace(/_/g, ' ')}
                </div>
                <div className="v6-chips">
                  {items.map((s) => <span key={s} className="v6-chip">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="v6-grid">
          <section className="v6-card">
            <h2>Education</h2>
            <p style={{ margin: 0 }}>{education.degree}</p>
            <p style={{ margin: '4px 0 0', color: 'var(--v6-muted)', fontSize: '0.9rem' }}>
              {education.institution} ({education.year})
            </p>
          </section>
          <section className="v6-card">
            <h2>Recognition</h2>
            {awards.map((a) => (
              <div key={a.title}>
                <strong>{a.title} ({a.year})</strong>
                <p style={{ margin: '4px 0 0', color: 'var(--v6-muted)', fontSize: '0.9rem' }}>{a.description}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};

export default PortfolioV6;
