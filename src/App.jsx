import Studio from './Studio';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { ArrowUpRight, ArrowLeft, X, Code2 } from 'lucide-react';
import { PROJECTS, DISCIPLINES, LUMINA_CLIPS } from './content';

const asset = (path) =>
  /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\.?\//, '')}`;
const media = (name) => asset(`media/${name}`);

function ExternalLink({ href, children, className = '' }) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');
  return (
    <a
      className={className}
      href={isExternal ? href : asset(href)}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  const [code, setCode] = useState(null);
  const [codeText, setCodeText] = useState('');
  const [codeStatus, setCodeStatus] = useState('');
  const [clip, setClip] = useState(0);

  useEffect(() => {
    const previous = document.activeElement;
    const node = dialog.current;
    node.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = before;
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    if (!code) return;
    const controller = new AbortController();
    fetch(asset(code.path), { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error('Unable to load source.');
        return r.text();
      })
      .then((text) => {
        setCodeText(text);
        setCodeStatus('ready');
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setCodeStatus('error');
      });
    return () => controller.abort();
  }, [code]);

  const chooseCode = (file) => {
    setCode(file);
    setCodeStatus('loading');
    setCodeText('');
  };

  const links = project.contentCards.filter((c) => c.type === 'link');
  const images = project.contentCards.filter((c) => c.type === 'image');

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="dossier">
        <div className="dossier-bar">
          <span className="eyebrow">CASE STUDY · {project.teamContext}</span>
          <button className="close-button" onClick={onClose} aria-label="Close project">
            <X size={18} />
          </button>
        </div>

        <div className="dossier-heading">
          <span className="eyebrow">{project.type}</span>
          <h2 id="dialog-title">{project.name}</h2>
          {project.subtitle && <p className="dossier-subtitle">{project.subtitle}</p>}
          <p>{project.desc}</p>
        </div>

        <dl className="dossier-facts">
          <div>
            <dt>ROLE</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>CONTEXT / TEAM</dt>
            <dd>{project.teamContext}</dd>
          </div>
          <div>
            <dt>PLATFORM & STACK</dt>
            <dd>{project.platform}</dd>
          </div>
          {project.recognition && (
            <div>
              <dt>RECOGNITION</dt>
              <dd>{project.recognition}</dd>
            </div>
          )}
        </dl>

        {links.length > 0 && (
          <div className="dossier-links">
            {links.map((c, idx) => (
              <ExternalLink
                key={c.content}
                href={c.content}
                className={idx === 0 ? 'btn-primary' : 'btn-secondary'}
              >
                {c.description}
              </ExternalLink>
            ))}
          </div>
        )}

        {project.id === 'lumina' && (
          <div className="footage">
            <div className="clip-controls" role="tablist" aria-label="Choose gameplay recording">
              {LUMINA_CLIPS.map((c, i) => (
                <button
                  key={c.file}
                  aria-pressed={clip === i}
                  onClick={() => setClip(i)}
                >
                  <span>0{i + 1}</span>
                  {c.label}
                </button>
              ))}
            </div>
            <video
              key={clip}
              controls
              playsInline
              preload="none"
              poster={media(LUMINA_CLIPS[clip].poster)}
              aria-label={`${LUMINA_CLIPS[clip].label} gameplay`}
              src={media(LUMINA_CLIPS[clip].file)}
            />
            <p className="caption">GAMEPLAY RECORDING / {LUMINA_CLIPS[clip].desc}</p>
          </div>
        )}

        <div className="dossier-body">
          <div className="prose">
            <ReactMarkdown>{project.detailedDesc}</ReactMarkdown>
          </div>
          <aside>
            <span className="eyebrow">FOCUS AREAS</span>
            {project.tag.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
            {project.id === 'lumina' && (
              <p className="aside-note">
                For the full interactive Behavior Inspector, 8-phase FocusActionRunner walkthrough, and 3D model viewer, open the Interactive Showcase above.
              </p>
            )}
          </aside>
        </div>

        {project.codeSnippets && (
          <section className="source-section">
            <div className="source-heading">
              <Code2 size={20} />
              <h3>Inspectable Source Excerpts</h3>
            </div>
            <div className="source-tabs">
              {project.codeSnippets.map((file) => (
                <button
                  key={file.fileName}
                  aria-pressed={code === file}
                  onClick={() => chooseCode(file)}
                >
                  {file.fileName}
                </button>
              ))}
            </div>
            {code && (
              <div className="source-output">
                <div className="source-toolbar">
                  <span>{code.fileName}</span>
                  <ExternalLink href={code.path}>Open raw file</ExternalLink>
                </div>
                <div aria-live="polite">
                  {codeStatus === 'loading' && <p>Loading source…</p>}
                  {codeStatus === 'error' && (
                    <p>Source could not be loaded. Try opening the raw file above.</p>
                  )}
                </div>
                {codeStatus === 'ready' && (
                  <pre tabIndex={0}>
                    <code>{codeText}</code>
                  </pre>
                )}
              </div>
            )}
          </section>
        )}

        {images.length > 0 && (
          <div className="project-gallery">
            {images.map((c, i) => (
              <figure key={c.content}>
                <a
                  href={c.content}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name} image ${i + 1} at full size`}
                >
                  <img
                    src={c.content}
                    loading="lazy"
                    alt={`${project.name} — screenshot ${i + 1}`}
                  />
                </a>
                <figcaption className="caption">
                  {project.name} / {String(i + 1).padStart(2, '0')} <span>OPEN FULL IMAGE ↗</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <button className="text-link dossier-back" onClick={onClose}>
          <ArrowLeft size={16} /> Back to selected work
        </button>
      </div>
    </dialog>
  );
}

export default function App() {
  return <Studio projects={PROJECTS} disciplines={DISCIPLINES} ProjectDialog={ProjectDialog} />;
}
