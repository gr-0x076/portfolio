import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { flagshipProjects } from '../data/projects';

const CATEGORIES = ['All', 'AI & RAG', 'Systems & Backend', 'ML & Vision'];

export default function ProjectsSection({ onSelectProject, onAccentHover }) {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    if (category === 'All') return flagshipProjects;
    return flagshipProjects.filter((p) => p.category === category);
  }, [category]);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="systems" className="section">
      <div className="container">
        <header className="section-header" data-reveal>
          <div>
            <div className="section-kicker">02 / Selected Systems</div>
            <h2 className="section-title">
              Six builds, <em>inspectable architecture</em>
            </h2>
          </div>
          <p className="section-note">
            Click any system to open its architecture dossier with interactive demos — including a
            playable Pulse FSM, Cassava score breakdown, and retrieval weight sandbox.
          </p>
        </header>

        <div className="filter-row" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`filter-tab ${category === cat ? 'is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project, idx) => {
            const isFeatured = category === 'All' && idx === 0;
            return (
              <button
                key={project.id}
                type="button"
                className={`project-card ${isFeatured ? 'is-featured' : ''}`}
                style={{ '--card-accent': project.accent }}
                onPointerMove={handleCardMove}
                onMouseEnter={() => onAccentHover(project.accent)}
                onMouseLeave={() => onAccentHover('#ff5a1f')}
                onClick={() => onSelectProject(project)}
                data-cursor="INSPECT"
                data-reveal
              >
                <div>
                  <div className="project-card-top">
                    <span className="project-index">
                      {project.index} / {project.year}
                    </span>
                    <span className="project-cat">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-summary">{project.summary}</p>
                </div>

                <div>
                  <div className="project-metrics">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="project-metric-val">{m.value}</div>
                        <div className="project-metric-lbl">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span className="project-stack-line">{project.stack.slice(0, 4).join(' · ')}</span>
                    <span className="project-cta">
                      Inspect
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
