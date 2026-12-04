import { useState } from 'react';
import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaCheck, FaCopy, FaDownload, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';
import './PortfolioV4.css';

const PortfolioV4 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const skillGroups = [
    { title: 'Frontend', items: technical_skills.frontend },
    { title: 'AI-Driven Dev', items: technical_skills.ai_and_productivity || [] },
    { title: 'Backend', items: technical_skills.backend },
    { title: 'Testing & QA', items: technical_skills.testing },
    { title: 'DevOps & Tools', items: technical_skills.tools_and_devops },
    { title: 'Security', items: technical_skills.security },
  ];

  return (
    <div className="v4-root">
      <div className="v4-header-wrap">
        <header className="v4-header">
          <a href="#v4-top" className="v4-brand">
            <span>{profile.name}</span>
            <span className="v4-brand-tag">V4 // STUDIO</span>
          </a>

          <nav className="v4-nav">
            <a href="#v4-ai">AI Workflow</a>
            <a href="#v4-exp">Experience</a>
            <a href="#v4-skills">Skills</a>
            <a href="#v4-contact">Contact</a>
          </nav>

          <div className="v4-actions">
            <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v4-cv-btn">
              <FaDownload /> CV
            </a>
          </div>
        </header>
      </div>

      <main id="v4-top" className="v4-container v4-main">
        <section className="v4-hero">
          <span className="v4-kicker">Senior React &amp; Full Stack Engineer</span>
          <h1 className="v4-h1">
            Crafting <span>high-velocity</span> web architecture.
          </h1>
          <p className="v4-summary">{profile.summary}</p>

          <div className="v4-stats-row">
            <div className="v4-stat-card">
              <div className="v4-stat-val">5+</div>
              <div className="v4-stat-lbl">Years Experience</div>
            </div>
            <div className="v4-stat-card">
              <div className="v4-stat-val">35%</div>
              <div className="v4-stat-lbl">AI Delivery Boost</div>
            </div>
            <div className="v4-stat-card">
              <div className="v4-stat-val">70%</div>
              <div className="v4-stat-lbl">Test Coverage Lift</div>
            </div>
            <div className="v4-stat-card">
              <div className="v4-stat-val">95%</div>
              <div className="v4-stat-lbl">Client Satisfaction</div>
            </div>
          </div>
        </section>

        <section id="v4-ai">
          <div className="v4-sec-head">
            <h2 className="v4-sec-title">AI-Driven Engineering</h2>
            <span className="v4-sec-num">01 / AI WORKFLOW</span>
          </div>
          <div className="v4-ai-grid">
            <div className="v4-card">
              <h3>Cursor IDE &amp; Multi-File Refactoring</h3>
              <p>
                Accelerating legacy-to-modern migrations (Vanilla JS to modular Vue/React) and
                component scaffolding while preserving strict architectural standards.
              </p>
            </div>
            <div className="v4-card">
              <h3>GitHub Copilot &amp; Automated TDD</h3>
              <p>
                Pairing Copilot with Jest and React Testing Library to expand unit test coverage
                by 70% and catch edge-case regressions early.
              </p>
            </div>
          </div>
        </section>

        <section id="v4-exp">
          <div className="v4-sec-head">
            <h2 className="v4-sec-title">Experience</h2>
            <span className="v4-sec-num">02 / TIMELINE</span>
          </div>
          <div className="v4-exp-list">
            {work_experience.map((job) => (
              <div key={job.company} className="v4-card">
                <div className="v4-exp-head">
                  <div>
                    <h3 className="v4-exp-role">
                      {job.role} · {job.company}
                    </h3>
                    <div className="v4-exp-meta">{job.location}</div>
                  </div>
                  <div className="v4-exp-meta">{job.duration}</div>
                </div>

                <div className="v4-pills">
                  {job.tech_stack.map((tech) => (
                    <span key={tech} className="v4-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="v4-bullets">
                  {job.key_achievements.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="v4-skills">
          <div className="v4-sec-head">
            <h2 className="v4-sec-title">Technical Capabilities</h2>
            <span className="v4-sec-num">03 / STACK</span>
          </div>
          <div className="v4-skills-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="v4-card">
                <h4 className="v4-skill-cat">{group.title}</h4>
                <div className="v4-pills" style={{ marginBottom: 0 }}>
                  {group.items.map((item) => (
                    <span key={item} className="v4-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="v4-contact">
          <div className="v4-sec-head">
            <h2 className="v4-sec-title">Connect</h2>
            <span className="v4-sec-num">04 / {education.institution} · {awards[0]?.title}</span>
          </div>
          <div className="v4-contact-row">
            <button type="button" onClick={handleCopy} className="v4-contact-card">
              <span>{profile.contact.email}</span>
              {copied ? <FaCheck color="#e5c158" /> : <FaCopy />}
            </button>
            <a href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`} className="v4-contact-card">
              <span>{profile.contact.phone}</span>
              <FaPhoneAlt />
            </a>
            <a
              href={`https://${profile.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v4-contact-card"
            >
              <span>LinkedIn</span>
              <FaLinkedin />
            </a>
          </div>
        </section>
      </main>

      <footer className="v4-container v4-footer">
        © {new Date().getFullYear()} {profile.name} — Studio Portfolio v4
      </footer>
    </div>
  );
};

export default PortfolioV4;
