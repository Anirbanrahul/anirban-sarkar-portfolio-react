import { useState } from 'react';
import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaCheck, FaCopy, FaDownload, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';
import './PortfolioV5.css';

const PortfolioV5 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="v5-root">
      <div className="v5-layout">
        <aside className="v5-rail">
          <div>
            <h1 className="v5-name">{profile.name}</h1>
            <p className="v5-role">{profile.title}</p>
          </div>
          <div className="v5-rail-links">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v5-rail-btn primary">
              <span>Download Resume</span>
              <FaDownload />
            </a>
            <button type="button" onClick={copyEmail} className="v5-rail-btn">
              <span>{profile.contact.email}</span>
              {copied ? <FaCheck color="#16a34a" /> : <FaCopy />}
            </button>
            <a href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`} className="v5-rail-btn">
              <span>{profile.contact.phone}</span>
              <FaPhoneAlt />
            </a>
            <a href={`https://${profile.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="v5-rail-btn">
              <span>LinkedIn</span>
              <FaLinkedin />
            </a>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--v5-muted)' }}>
            <strong>Education:</strong> {education.degree} — {education.institution} ({education.year})
          </div>
          {awards[0] && (
            <div style={{ fontSize: '0.82rem', color: 'var(--v5-muted)' }}>
              <strong>Award:</strong> {awards[0].title} ({awards[0].year})
            </div>
          )}
        </aside>

        <main className="v5-main">
          <section className="v5-card">
            <h2 className="v5-sec-title">Executive Summary</h2>
            <p style={{ margin: 0, color: 'var(--v5-muted)' }}>{profile.summary}</p>
            <div className="v5-stats">
              <div className="v5-stat"><strong>5+ yrs</strong><span>Experience</span></div>
              <div className="v5-stat"><strong>35%</strong><span>AI Velocity</span></div>
              <div className="v5-stat"><strong>70%</strong><span>Test Coverage</span></div>
              <div className="v5-stat"><strong>95%</strong><span>Client CSAT</span></div>
            </div>
          </section>

          <section className="v5-card">
            <h2 className="v5-sec-title">Work Experience</h2>
            {work_experience.map((job) => (
              <div key={job.company} className="v5-exp-item">
                <div className="v5-exp-head">
                  <strong>{job.role} — {job.company}</strong>
                  <span style={{ fontSize: '0.84rem', color: 'var(--v5-blue)', fontWeight: 600 }}>{job.duration}</span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--v5-muted)' }}>{job.location}</div>
                <div className="v5-pills">
                  {job.tech_stack.map((t) => <span key={t} className="v5-pill">{t}</span>)}
                </div>
                <ul className="v5-bullets">
                  {job.key_achievements.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section className="v5-card">
            <h2 className="v5-sec-title">Technical Skills</h2>
            <div className="v5-skills-grid">
              {Object.entries(technical_skills).map(([cat, items]) => (
                <div key={cat}>
                  <h4 style={{ margin: '0 0 8px', textTransform: 'capitalize', fontSize: '0.9rem' }}>
                    {cat.replace(/_/g, ' ')}
                  </h4>
                  <div className="v5-pills" style={{ margin: 0 }}>
                    {items.map((s) => <span key={s} className="v5-pill">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default PortfolioV5;
