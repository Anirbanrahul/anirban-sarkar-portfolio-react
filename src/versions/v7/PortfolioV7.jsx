import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaDownload, FaEnvelope, FaLinkedin } from 'react-icons/fa';
import './PortfolioV7.css';

const PortfolioV7 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;

  return (
    <div className="v7-root">
      <div className="v7-wrap">
        <header className="v7-masthead">
          <div>
            <h1 className="v7-title">{profile.name}</h1>
            <div className="v7-subtitle">{profile.title}</div>
          </div>
          <div className="v7-actions">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v7-btn solid">
              <FaDownload /> Resume PDF
            </a>
            <a href={`mailto:${profile.contact.email}`} className="v7-btn">
              <FaEnvelope /> Email
            </a>
            <a href={`https://${profile.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="v7-btn">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </header>

        <div className="v7-cols">
          <section>
            <h2 className="v7-h2">Profile &amp; AI-Driven Practice</h2>
            <p style={{ margin: '0 0 16px', color: 'var(--v7-muted)' }}>{profile.summary}</p>
            <h2 className="v7-h2" style={{ marginTop: 28 }}>Work Experience</h2>
            {work_experience.map((job) => (
              <article key={job.company} className="v7-job">
                <h3>{job.role} — {job.company}</h3>
                <div className="v7-meta">{job.duration} · {job.location}</div>
                <div className="v7-tags">
                  {job.tech_stack.map((t) => <span key={t} className="v7-tag">{t}</span>)}
                </div>
                <ul className="v7-list">
                  {job.key_achievements.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
              </article>
            ))}
          </section>

          <aside>
            <h2 className="v7-h2">Technical Index</h2>
            {Object.entries(technical_skills).map(([cat, items]) => (
              <div key={cat} style={{ marginBottom: 18 }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.76rem', textTransform: 'uppercase', color: 'var(--v7-teal)', marginBottom: 6 }}>
                  {cat.replace(/_/g, ' ')}
                </div>
                <div className="v7-tags">
                  {items.map((s) => <span key={s} className="v7-tag">{s}</span>)}
                </div>
              </div>
            ))}

            <h2 className="v7-h2" style={{ marginTop: 28 }}>Education &amp; Honors</h2>
            <p style={{ margin: '0 0 8px' }}><strong>{education.degree}</strong><br />{education.institution} ({education.year})</p>
            {awards.map((a) => (
              <p key={a.title} style={{ margin: '12px 0 0', color: 'var(--v7-muted)', fontSize: '0.9rem' }}>
                <strong>{a.title} ({a.year}):</strong> {a.description}
              </p>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PortfolioV7;
