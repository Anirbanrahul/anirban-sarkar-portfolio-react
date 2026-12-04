import { useState } from 'react';
import { resumeData } from '../../data/resume';
import resumePdf from '../../assets/Anirban_Resumer_React.pdf';
import { FaCheck, FaCopy, FaDownload, FaEnvelope, FaLinkedin, FaPhoneAlt, FaTerminal } from 'react-icons/fa';
import './PortfolioV3.css';

const PortfolioV3 = () => {
  const { profile, technical_skills, work_experience, education, awards } = resumeData;
  const [skillQuery, setSkillQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const skillEntries = [
    { label: 'frontend', items: technical_skills.frontend },
    { label: 'ai_and_productivity', items: technical_skills.ai_and_productivity || [] },
    { label: 'backend', items: technical_skills.backend },
    { label: 'testing', items: technical_skills.testing },
    { label: 'tools_and_devops', items: technical_skills.tools_and_devops },
    { label: 'security', items: technical_skills.security },
  ].map((group) => ({
    ...group,
    items: group.items.filter((item) =>
      item.toLowerCase().includes(skillQuery.trim().toLowerCase())
    ),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="v3-root">
      <header className="v3-topbar">
        <div className="v3-topbar-left">
          <div className="v3-dots" aria-hidden="true">
            <span className="v3-dot red" />
            <span className="v3-dot yellow" />
            <span className="v3-dot green" />
          </div>
          <div className="v3-path">
            anirban-sarkar — <strong>~/portfolio/v3</strong>
          </div>
        </div>

        <div className="v3-topbar-right">
          <a href={resumePdf} download="Anirban_Sarkar_Resume.pdf" className="v3-dl-btn">
            <FaDownload /> resume.pdf
          </a>
        </div>
      </header>

      <div className="v3-shell">
        <aside className="v3-sidebar">
          <div className="v3-sidebar-title">Explorer</div>
          <nav className="v3-file-list">
            <a href="#v3-overview" className="v3-file-link">
              <span className="v3-file-ext">TSX</span> overview.tsx
            </a>
            <a href="#v3-ai" className="v3-file-link">
              <span className="v3-file-ext">MD</span> ai_workflow.md
            </a>
            <a href="#v3-exp" className="v3-file-link">
              <span className="v3-file-ext">JSON</span> experience.json
            </a>
            <a href="#v3-skills" className="v3-file-link">
              <span className="v3-file-ext">TS</span> skills.config.ts
            </a>
            <a href="#v3-contact" className="v3-file-link">
              <span className="v3-file-ext">SH</span> contact.sh
            </a>
          </nav>

          <div className="v3-sidebar-meta">
            <div className="v3-online">
              <span className="v3-pulse" />
              <span>status: open_to_work</span>
            </div>
            <div>edu: {education.degree.split('(')[0].trim()}</div>
            <div>award: {awards[0]?.title} ({awards[0]?.year})</div>
          </div>
        </aside>

        <main className="v3-content">
          {/* OVERVIEW */}
          <section id="v3-overview" className="v3-window">
            <div className="v3-window-head">
              <span><FaTerminal style={{ marginRight: 6 }} /> overview.tsx</span>
              <span>branch: main</span>
            </div>
            <div className="v3-window-body">
              <div className="v3-prompt">$ whoami --verbose</div>
              <h1 className="v3-hero-h1">{profile.name}</h1>
              <p className="v3-hero-sub">{profile.title}</p>
              <p className="v3-hero-desc">{profile.summary}</p>

              <div className="v3-telemetry-grid">
                <div className="v3-telemetry-card">
                  <div className="v3-telemetry-val">5+ yrs</div>
                  <div className="v3-telemetry-key">EXPERIENCE</div>
                </div>
                <div className="v3-telemetry-card">
                  <div className="v3-telemetry-val">+35%</div>
                  <div className="v3-telemetry-key">AI_DELIVERY_SPEED</div>
                </div>
                <div className="v3-telemetry-card">
                  <div className="v3-telemetry-val">+70%</div>
                  <div className="v3-telemetry-key">TEST_COVERAGE</div>
                </div>
                <div className="v3-telemetry-card">
                  <div className="v3-telemetry-val">95%</div>
                  <div className="v3-telemetry-key">CLIENT_SATISFACTION</div>
                </div>
              </div>
            </div>
          </section>

          {/* AI WORKFLOW */}
          <section id="v3-ai" className="v3-window">
            <div className="v3-window-head">
              <span>ai_workflow.md</span>
              <span>Copilot + Cursor IDE</span>
            </div>
            <div className="v3-window-body">
              <div className="v3-ai-grid">
                <div className="v3-ai-item">
                  <h4>01. Cursor IDE &amp; Agentic Refactoring</h4>
                  <p>
                    Multi-file context editing, legacy Vanilla JS to modular Vue/React migrations,
                    and rapid component scaffolding with strict architectural guardrails.
                  </p>
                </div>
                <div className="v3-ai-item">
                  <h4>02. GitHub Copilot &amp; Automated TDD</h4>
                  <p>
                    Accelerating Jest &amp; React Testing Library coverage (+70% at ATMECS) by
                    generating edge-case assertions, mocks, and regression suites.
                  </p>
                </div>
                <div className="v3-ai-item">
                  <h4>03. Prompt Engineering &amp; Code Review</h4>
                  <p>
                    Structured prompting for TypeScript/ES6+ safety, WCAG accessibility checks,
                    and OWASP XSS/CSRF sanitization audits.
                  </p>
                </div>
                <div className="v3-ai-item">
                  <h4>04. Performance &amp; Core Web Vitals</h4>
                  <p>
                    Combining AI-assisted bundle analysis with code splitting, memoization, and
                    API caching to cut load times by up to 30%.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section id="v3-exp" className="v3-window">
            <div className="v3-window-head">
              <span>experience.json</span>
              <span>{work_experience.length} roles</span>
            </div>
            <div className="v3-window-body">
              <div className="v3-exp-list">
                {work_experience.map((job) => (
                  <div key={job.company} className="v3-exp-card">
                    <div className="v3-exp-top">
                      <div>
                        <h3 className="v3-exp-role">{job.role}</h3>
                        <div className="v3-exp-company">
                          {job.company} · {job.location}
                        </div>
                      </div>
                      <span className="v3-exp-duration">{job.duration}</span>
                    </div>

                    <div className="v3-tech-row">
                      {job.tech_stack.map((tech) => (
                        <span key={tech} className="v3-tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="v3-bullets">
                      {job.key_achievements.map((ach, idx) => (
                        <li key={idx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section id="v3-skills" className="v3-window">
            <div className="v3-window-head">
              <span>skills.config.ts</span>
              <input
                type="text"
                className="v3-search-input"
                placeholder="Filter skills (e.g. Cursor, React)..."
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                aria-label="Filter skills"
              />
            </div>
            <div className="v3-window-body">
              <div className="v3-skills-cols">
                {skillEntries.map((group) => (
                  <div key={group.label} className="v3-skill-block">
                    <h4 className="v3-skill-block-title">{group.label}</h4>
                    <div className="v3-skill-chips">
                      {group.items.map((item) => (
                        <span key={item} className="v3-skill-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="v3-contact" className="v3-window">
            <div className="v3-window-head">
              <span>contact.sh</span>
              <span>ready</span>
            </div>
            <div className="v3-window-body">
              <div className="v3-contact-grid">
                <button type="button" onClick={handleCopy} className="v3-contact-btn">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaEnvelope color="#10b981" /> {profile.contact.email}
                  </span>
                  {copied ? <FaCheck color="#10b981" /> : <FaCopy />}
                </button>
                <a
                  href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`}
                  className="v3-contact-btn"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaPhoneAlt color="#38bdf8" /> {profile.contact.phone}
                  </span>
                  <span>call</span>
                </a>
                <a
                  href={`https://${profile.contact.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-contact-btn"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FaLinkedin color="#f59e0b" /> LinkedIn Profile
                  </span>
                  <span>open ↗</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default PortfolioV3;
