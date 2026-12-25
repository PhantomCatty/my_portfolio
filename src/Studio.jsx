import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Code2,
  Cpu,
  Layers,
  Workflow,
  FileText,
  Mail,
  Gamepad2,
  Award,
  Plus,
  Minus,
} from 'lucide-react';
import {
  USER_PROFILE,
  SKILL_NODES,
  SITE_LINKS,
  EXPERIENCE_ITEMS,
  EDUCATION_AND_HONORS,
} from './content';

const asset = (path) =>
  /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\.?\//, '')}`;
const media = (name) => asset(`media/${name}`);

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'systems', label: 'Systems & Engineering' },
  { id: 'interactive', label: 'Interactive & Tech Art' },
  { id: 'commercial', label: 'Commercial & Design' },
];

const DISCIPLINE_ICONS = {
  code: Code2,
  art: Layers,
  design: Cpu,
  tool: Workflow,
};

export default function Studio({ projects, disciplines, ProjectDialog }) {
  const DossierView = ProjectDialog;
  const [project, setProject] = useState(() =>
    projects.find((p) => `#project-${p.id}` === window.location.hash)
  );
  const [activeDiscipline, setActiveDiscipline] = useState('code');
  const [section, setSection] = useState('work');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const sync = () =>
      setProject(projects.find((p) => `#project-${p.id}` === window.location.hash));
    window.addEventListener('hashchange', sync);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSection(e.target.id);
        });
      },
      { rootMargin: '-25% 0px -55% 0px' }
    );
    document.querySelectorAll('main > section[id]').forEach((node) => observer.observe(node));
    return () => {
      window.removeEventListener('hashchange', sync);
      observer.disconnect();
    };
  }, [projects]);

  const openProject = (p) => {
    window.history.pushState(null, '', `#project-${p.id}`);
    setProject(p);
  };

  const closeProject = () => {
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}#work`
    );
    setProject(undefined);
  };

  const flagship = projects[0];
  const secondaryProjects = projects
    .slice(1)
    .filter((p) => filter === 'all' || p.categories.includes(filter));
  const showFlagship = filter === 'all' || flagship.categories.includes(filter);
  const currentDiscipline = disciplines.find((d) => d.id === activeDiscipline);

  return (
    <div className="studio-shell">
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand-mark" aria-label="Zhenming Duan home">
            <span className="brand-dot" aria-hidden="true" />
            <span>ZHENMING DUAN</span>
          </a>

          <nav className="top-nav" aria-label="Primary navigation">
            {[
              ['work', 'Selected Work'],
              ['experience', 'Experience'],
              ['capabilities', 'Capabilities'],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={section === id ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-cta"
              href={asset(SITE_LINKS.resume)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={14} aria-hidden="true" />
              <span>CV / Resume</span>
            </a>
            <a className="header-cta primary" href={`mailto:${SITE_LINKS.email}`}>
              <Mail size={14} aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow">{USER_PROFILE.roleTitle}</p>
              <h1 id="hero-title">
                Zhenming <span>Duan</span>
              </h1>
              <p className="hero-lead">{USER_PROFILE.bio}</p>

              <div className="hero-cta-row">
                <a className="btn-primary" href="#work">
                  Selected Work <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a
                  className="btn-accent"
                  href={asset(SITE_LINKS.luminaArchive)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LUMINA Interactive Showcase <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="btn-secondary"
                  href={asset(SITE_LINKS.resume)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume PDF <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="utility-links" aria-label="External profiles and contact">
                <a href={`mailto:${SITE_LINKS.email}`}>
                  <Mail size={14} aria-hidden="true" />
                  {SITE_LINKS.email}
                </a>
                <a href={SITE_LINKS.steam} target="_blank" rel="noopener noreferrer">
                  <Gamepad2 size={14} aria-hidden="true" />
                  Steam (LUMINA) ↗
                </a>
                <a href={SITE_LINKS.itch} target="_blank" rel="noopener noreferrer">
                  itch.io Prototypes ↗
                </a>
                {SITE_LINKS.githubUrl && (
                  <a href={SITE_LINKS.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}
              </div>

              <dl className="hero-facts">
                {USER_PROFILE.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="hero-portrait-panel">
              <figure className="portrait-frame">
                <img
                  src={USER_PROFILE.avatar}
                  alt="Zhenming Duan"
                  fetchPriority="high"
                />
                <figcaption>
                  <span>ZHENMING DUAN</span>
                  <span>GAME SYSTEMS · TECH ART · ENGINEERING</span>
                </figcaption>
              </figure>
              <dl className="hero-specs">
                {USER_PROFILE.attributes.map((attr) => (
                  <div key={attr.label}>
                    <dt>{attr.label}</dt>
                    <dd>{attr.text}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section id="work" className="section-block" aria-labelledby="work-title">
          <div className="section-header">
            <div>
              <span className="section-index">01 / SELECTED WORK</span>
              <h2 id="work-title">Projects &amp; Engineering Case Studies</h2>
            </div>
            <div className="filter-bar" role="group" aria-label="Filter projects by discipline">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {showFlagship && (
            <article className="flagship-card">
              <div className="flagship-media">
                <img
                  src={media('hero.webp')}
                  alt="LUMINA: Echoes of Astalia — Astalia in her shared apartment"
                />
                <span className="flagship-badge">FLAGSHIP · IN DEVELOPMENT · UNITY 6</span>
              </div>

              <div className="flagship-body">
                <div className="card-meta-row">
                  <span>{flagship.type}</span>
                  <span>{flagship.teamContext}</span>
                </div>
                <h3>
                  {flagship.name} <span>— {flagship.subtitle}</span>
                </h3>
                <p className="flagship-desc">{flagship.desc}</p>

                <ul className="highlight-list">
                  {flagship.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="flagship-actions">
                  <a
                    className="btn-accent"
                    href={asset(SITE_LINKS.luminaArchive)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Launch Interactive Showcase (3D &amp; Systems Lab){' '}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <button className="btn-secondary" onClick={() => openProject(flagship)}>
                    Project Dossier &amp; Footage
                  </button>
                  <a
                    className="text-link"
                    href={SITE_LINKS.steam}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Steam Page <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          )}

          <div className="project-grid">
            {secondaryProjects.map((p) => {
              const previewImg = p.contentCards.find((c) => c.type === 'image');
              return (
                <article key={p.id} className="project-card">
                  <button
                    className="card-media-trigger"
                    onClick={() => openProject(p)}
                    aria-label={`Open ${p.name} case study`}
                  >
                    {previewImg ? (
                      <img
                        src={previewImg.content}
                        alt={`${p.name} preview`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="card-tech-plate">
                        <span className="plate-code">{p.visualSpec?.codeLabel}</span>
                        <strong>{p.visualSpec?.title}</strong>
                        <div className="plate-metrics">
                          {p.visualSpec?.metrics.map((m) => (
                            <span key={m}>{m}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    <span className="card-open-pill" aria-hidden="true">
                      Inspect <ArrowUpRight size={14} />
                    </span>
                  </button>

                  <div className="card-body">
                    <div className="card-meta-row">
                      <span>{p.type}</span>
                      <span>{p.teamContext}</span>
                    </div>

                    <h3>
                      <button onClick={() => openProject(p)}>
                        {p.name}
                        {p.subtitle && <small>{p.subtitle}</small>}
                      </button>
                    </h3>

                    {p.recognition && (
                      <p className="recognition-line">
                        <Award size={14} aria-hidden="true" />
                        {p.recognition}
                      </p>
                    )}

                    <p className="card-desc">{p.desc}</p>

                    <div className="card-tags">
                      {p.tag.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                      {p.codeSnippets && <span className="code-badge">C# Source</span>}
                    </div>

                    <div className="card-footer">
                      <span className="card-role">{p.role}</span>
                      <button className="text-link" onClick={() => openProject(p)}>
                        Case Study <ArrowUpRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="experience" className="section-block" aria-labelledby="exp-title">
          <div className="section-header">
            <div>
              <span className="section-index">02 / EXPERIENCE &amp; RECOGNITION</span>
              <h2 id="exp-title">Industry Delivery, Research &amp; Honors</h2>
            </div>
            <a
              className="btn-secondary"
              href={asset(SITE_LINKS.resume)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Full CV (PDF) <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="experience-layout">
            <div className="timeline-column">
              {EXPERIENCE_ITEMS.map((item) => (
                <article key={item.org} className="timeline-item">
                  <div className="timeline-meta">
                    <span className="mono-period">{item.period}</span>
                    <span className="timeline-location">{item.location}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p className="timeline-org">{item.org}</p>
                  <ul className="highlight-list">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <aside className="credentials-column">
              <div className="credential-box">
                <span className="eyebrow">EDUCATION</span>
                <h3>{EDUCATION_AND_HONORS.education.school}</h3>
                <p className="credential-primary">{EDUCATION_AND_HONORS.education.degree}</p>
                <p className="credential-meta">{EDUCATION_AND_HONORS.education.period}</p>
                <p className="credential-detail">{EDUCATION_AND_HONORS.education.gpa}</p>
                <p className="credential-courses">
                  Core coursework: {EDUCATION_AND_HONORS.education.courses}
                </p>
              </div>

              <div className="credential-box">
                <span className="eyebrow">SELECTED HONORS &amp; AWARDS</span>
                <ul className="honors-list">
                  {EDUCATION_AND_HONORS.honors.map((h) => (
                    <li key={h.title}>
                      <span className="mono-period">{h.year}</span>
                      <div>
                        <strong>{h.title}</strong>
                        <p>{h.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section id="capabilities" className="section-block" aria-labelledby="cap-title">
          <div className="section-header">
            <div>
              <span className="section-index">03 / CAPABILITIES</span>
              <h2 id="cap-title">Engineering in Service of Experience</h2>
            </div>
            <p className="section-subcopy">
              I work across gameplay architecture, real-time graphics, economy design, and production tooling—connecting how a system is built to how it feels to inhabit.
            </p>
          </div>

          <div className="capabilities-layout">
            <div className="discipline-list" role="tablist" aria-label="Disciplines">
              {disciplines.map((d) => {
                const Icon = DISCIPLINE_ICONS[d.id] || Code2;
                return (
                  <button
                    key={d.id}
                    role="tab"
                    aria-selected={activeDiscipline === d.id}
                    className="discipline-tab"
                    onClick={() => setActiveDiscipline(d.id)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <div>
                      <strong>{d.label}</strong>
                      <span>{d.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="discipline-panel" role="tabpanel">
              <div className="panel-header">
                <span className="eyebrow">{currentDiscipline.label}</span>
                <h3>{currentDiscipline.title}</h3>
                <p>{currentDiscipline.note}</p>
              </div>

              <div className="skill-details">
                {SKILL_NODES.filter((n) => n.category === activeDiscipline).map((n, idx) => (
                  <details key={n.id} open={idx === 0}>
                    <summary>
                      <span>{n.label}</span>
                      <Plus className="plus" size={16} aria-hidden="true" />
                      <Minus className="minus" size={16} aria-hidden="true" />
                    </summary>
                    <p>{n.desc}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>Zhenming Duan</strong>
            <p>Technical Game Developer &amp; Creative Technologist</p>
          </div>
          <div className="footer-links">
            <a href={`mailto:${SITE_LINKS.email}`}>Email</a>
            <a href={asset(SITE_LINKS.resume)} target="_blank" rel="noopener noreferrer">
              Resume PDF
            </a>
            <a
              href={asset(SITE_LINKS.luminaArchive)}
              target="_blank"
              rel="noopener noreferrer"
            >
              LUMINA Showcase
            </a>
            <a href={SITE_LINKS.steam} target="_blank" rel="noopener noreferrer">
              Steam
            </a>
            <a href={SITE_LINKS.itch} target="_blank" rel="noopener noreferrer">
              itch.io
            </a>
            <a href="#top" className="back-top">
              Top <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {project && <DossierView key={project.id} project={project} onClose={closeProject} />}
    </div>
  );
}
