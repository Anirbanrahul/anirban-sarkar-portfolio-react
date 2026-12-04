import { useState } from 'react';
import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaArrowRight, FaCheck, FaCopy, FaDownload, FaLinkedin, FaPhoneAlt, FaRobot } from 'react-icons/fa';
import './PortfolioV2.css';

const SKILL_CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'ai_and_productivity', label: 'AI & Productivity' },
  { key: 'backend', label: 'Backend' },
  { key: 'testing', label: 'Testing' },
  { key: 'tools_and_devops', label: 'DevOps & Tools' },
  { key: 'security', label: 'Security' },
];

const PortfolioV2 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;
  const [selectedExp, setSelectedExp] = useState(0);
  const [skillFilter, setSkillFilter] = useState('all');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const visibleCategories = SKILL_CATEGORIES.filter(
    (c) => c.key !== 'all' && (skillFilter === 'all' || skillFilter === c.key)
  );

  const activeJob = work_experience[selectedExp];

  return (
    <div className="v2-root">
      <header className="v2-header">
        <div className="v2-container v2-header-inner">
          <a href="#v2-top" className="v2-brand">
            <span>{profile.name}</span>
            <span className="v2-brand-badge">V2 // EDITORIAL</span>
          </a>

          <nav className="v2-nav">
            <a href="#v2-experience">Experience</a>
            <a href="#v2-skills">Capabilities</a>
            <a href="#v2-contact">Contact</a>
          </nav>

          <div className="v2-header-actions">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v2-btn v2-btn-primary">
              <FaDownload /> CV
            </a>
          </div>
        </div>
      </header>

      <main id="v2-top" className="v2-container v2-main">
        {/* HERO BENTO */}
        <section id="v2-top-hero" className="v2-hero-grid">
          <div className="v2-card v2-hero-main">
            <div>
              <div className="v2-status-pill">
                <span className="v2-status-dot" />
                <span>Available for Senior Frontend / Full Stack Roles</span>
              </div>
              <h1 className="v2-hero-title" style={{ marginTop: '20px' }}>
                Engineering fast, <span>AI-accelerated</span> web products.
              </h1>
              <p className="v2-hero-role">{profile.title}</p>
            </div>

            <p className="v2-hero-summary">{profile.summary}</p>

            <div className="v2-hero-cta">
              <a href={`mailto:${profile.contact.email}`} className="v2-btn v2-btn-primary">
                Start a Conversation <FaArrowRight />
              </a>
              <a
                href={`https://${profile.contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn v2-btn-outline"
              >
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>

          <div className="v2-hero-side">
            <div className="v2-metrics-grid">
              <div className="v2-metric-box">
                <div className="v2-metric-val">5+ yrs</div>
                <div className="v2-metric-label">Production Experience</div>
              </div>
              <div className="v2-metric-box">
                <div className="v2-metric-val">35%</div>
                <div className="v2-metric-label">Faster AI Delivery</div>
              </div>
              <div className="v2-metric-box">
                <div className="v2-metric-val">70%</div>
                <div className="v2-metric-label">Test Coverage Lift</div>
              </div>
              <div className="v2-metric-box">
                <div className="v2-metric-val">30%</div>
                <div className="v2-metric-label">Perf Optimization</div>
              </div>
            </div>

            <div className="v2-ai-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FF4D1C' }}>
                <FaRobot />
                <span style={{ fontFamily: 'var(--v2-font-mono)', fontSize: '0.75rem', fontWeight: 600 }}>
                  AI-DRIVEN WORKFLOW
                </span>
              </div>
              <h3>Copilot &amp; Cursor Native</h3>
              <p>
                Integrating AI-assisted architecture, automated Jest/RTL test generation, and LLM refactoring
                into daily production engineering.
              </p>
              <div className="v2-ai-tags">
                {(technical_skills.ai_and_productivity || []).slice(0, 6).map((item) => (
                  <span key={item} className="v2-ai-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="v2-experience">
          <div className="v2-section-head">
            <div>
              <span className="v2-section-label">01 // Career Timeline</span>
              <h2 className="v2-section-title">Work Experience</h2>
            </div>
            <span style={{ fontFamily: 'var(--v2-font-mono)', fontSize: '0.8rem', color: 'var(--v2-muted)' }}>
              Select a role to inspect impact
            </span>
          </div>

          <div className="v2-exp-layout">
            <div className="v2-exp-tabs">
              {work_experience.map((job, idx) => (
                <button
                  key={job.company}
                  type="button"
                  className={`v2-exp-tab ${selectedExp === idx ? 'active' : ''}`}
                  onClick={() => setSelectedExp(idx)}
                >
                  <div className="v2-exp-tab-company">{job.company}</div>
                  <div className="v2-exp-tab-role">{job.role}</div>
                  <div className="v2-exp-tab-date">{job.duration}</div>
                </button>
              ))}
            </div>

            <div className="v2-card">
              <div className="v2-exp-detail-head">
                <div>
                  <h3 className="v2-exp-detail-role">
                    {activeJob.role} — {activeJob.company}
                  </h3>
                  <div className="v2-exp-detail-meta">
                    {activeJob.duration} · {activeJob.location}
                  </div>
                </div>
              </div>

              <div className="v2-stack-row">
                {activeJob.tech_stack.map((tech) => (
                  <span key={tech} className="v2-stack-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="v2-achievement-list">
                {activeJob.key_achievements.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="v2-skills">
          <div className="v2-section-head">
            <div>
              <span className="v2-section-label">02 // Technical Matrix</span>
              <h2 className="v2-section-title">Skills &amp; Tooling</h2>
            </div>

            <div className="v2-filter-bar">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  className={`v2-filter-btn ${skillFilter === cat.key ? 'active' : ''}`}
                  onClick={() => setSkillFilter(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="v2-skills-grid">
            {visibleCategories.map((cat) => (
              <div key={cat.key} className="v2-card v2-skill-group">
                <h4>{cat.label}</h4>
                <div className="v2-skill-tags">
                  {(technical_skills[cat.key] || []).map((skill) => (
                    <span key={skill} className="v2-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION, AWARD & CONTACT */}
        <section id="v2-contact" className="v2-bottom-grid">
          <div className="v2-card">
            <span className="v2-section-label">03 // Education</span>
            <h3 style={{ fontFamily: 'var(--v2-font-display)', margin: '0 0 8px' }}>{education.degree}</h3>
            <p style={{ color: 'var(--v2-muted)', margin: 0 }}>
              {education.institution} ({education.year})
            </p>
          </div>

          <div className="v2-card">
            <span className="v2-section-label">04 // Recognition</span>
            {awards.map((award) => (
              <div key={award.title}>
                <h3 style={{ fontFamily: 'var(--v2-font-display)', margin: '0 0 8px' }}>
                  {award.title} · {award.year}
                </h3>
                <p style={{ color: 'var(--v2-muted)', margin: 0, fontSize: '0.92rem' }}>{award.description}</p>
              </div>
            ))}
          </div>

          <div className="v2-card">
            <span className="v2-section-label">05 // Direct Contact</span>
            <h3 style={{ fontFamily: 'var(--v2-font-display)', margin: '0 0 12px' }}>Let&apos;s build together</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="v2-btn v2-btn-outline"
                style={{ justifyContent: 'space-between' }}
              >
                <span>{profile.contact.email}</span>
                {copied ? <FaCheck color="#16a34a" /> : <FaCopy />}
              </button>
              <a
                href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`}
                className="v2-btn v2-btn-outline"
                style={{ justifyContent: 'space-between' }}
              >
                <span>{profile.contact.phone}</span>
                <FaPhoneAlt />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="v2-container v2-footer">
        <span>© {new Date().getFullYear()} {profile.name} — Editorial Portfolio v2</span>
        <span>Built with React + Vite</span>
      </footer>
    </div>
  );
};

export default PortfolioV2;
