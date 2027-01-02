import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { flagshipProjects } from '../data/projects';
import SlidingFilterTabs from './SlidingFilterTabs';

const CATEGORIES = ['All', 'AI & RAG', 'Systems & Backend', 'ML & Vision'];
const CATEGORY_ITEMS = CATEGORIES.map((c) => ({ value: c, label: c }));

const BENTO_SPANS = {
  cassava: 'proj-span-7',
  'exam-portal': 'proj-span-5',
  'posix-shell': 'proj-span-5',
  contextmesh: 'proj-span-7',
  'intent-rec': 'proj-span-6',
  pulse: 'proj-span-6',
};

function ProjectVisual({ project }) {
  if (project.id === 'cassava') {
    return (
      <div className="proj-visual proj-visual-plot">
        <img
          src={project.plots.curve}
          alt="Cassava V1 vs V2 progressive resizing training curve"
          loading="lazy"
        />
        <span className="proj-visual-caption">256→384px progressive curve · +0.3275 jump</span>
      </div>
    );
  }

  if (project.id === 'exam-portal') {
    return (
      <div className="proj-visual proj-visual-diagram" aria-hidden="true">
        <svg viewBox="0 0 360 88" className="proj-svg">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="4" y="22" width="76" height="44" rx="4" />
            <rect x="96" y="22" width="76" height="44" rx="4" />
            <rect x="188" y="22" width="76" height="44" rx="4" />
            <rect x="280" y="22" width="76" height="44" rx="4" stroke="var(--card-accent)" />
            <path d="M80 44h16M172 44h16M264 44h16" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.4" />
            <path className="task-cable-line" d="M80 44h16M172 44h16M264 44h16" stroke="var(--card-accent)" strokeWidth="2" />
          </g>
          <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" textAnchor="middle" fill="currentColor">
            <text x="42" y="42" fontWeight="600">4 BLPR</text>
            <text x="42" y="55" opacity="0.62">auth/admin</text>
            <text x="134" y="42" fontWeight="600">43 RTS</text>
            <text x="134" y="55" opacity="0.62">OpenAPI 3.0</text>
            <text x="226" y="42" fontWeight="600">10 ORM</text>
            <text x="226" y="55" opacity="0.62">SQLAlchemy</text>
            <text x="318" y="42" fontWeight="600" fill="var(--card-accent)">3 RBAC</text>
            <text x="318" y="55" opacity="0.72">invariants</text>
          </g>
        </svg>
      </div>
    );
  }

  if (project.id === 'posix-shell') {
    return (
      <div className="proj-visual proj-visual-term" aria-hidden="true">
        <div className="mini-term-line">
          <span className="mini-term-p">$</span> cat access.log | grep 502 &gt; err.txt
        </div>
        <div className="mini-term-line">
          <span className="mini-term-p">$</span> sleep 2 &amp; &amp;&amp; jobs
        </div>
        <div className="mini-term-out">[1] Running · LCP tab complete ready</div>
      </div>
    );
  }

  if (project.id === 'contextmesh') {
    return (
      <div className="proj-visual proj-visual-diagram" aria-hidden="true">
        <div className="mini-bars">
          <div className="mini-bar-row">
            <span>transcript_only</span>
            <div className="mini-bar-track">
              <div className="mini-bar-fill" style={{ width: '35.4%' }} />
            </div>
            <strong>0.354</strong>
          </div>
          <div className="mini-bar-row">
            <span>hybrid + SigLIP*</span>
            <div className="mini-bar-track">
              <div className="mini-bar-fill is-accent" style={{ width: '100%' }} />
            </div>
            <strong>1.000</strong>
          </div>
          <div className="mini-modal-chips">
            <span>PDF</span>
            <span>IMG</span>
            <span>AUDIO</span>
            <span>VIDEO</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'intent-rec') {
    return (
      <div className="proj-visual proj-visual-diagram" aria-hidden="true">
        <svg viewBox="0 0 360 80" className="proj-svg">
          <line x1="16" y1="62" x2="344" y2="62" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="28" y="59" width="76" height="3" fill="currentColor" opacity="0.35" />
          <rect x="142" y="24" width="76" height="38" rx="2" fill="currentColor" opacity="0.45" />
          <rect x="256" y="14" width="76" height="48" rx="2" fill="var(--card-accent)" />
          <g fontFamily="JetBrains Mono, monospace" fontSize="10.5" textAnchor="middle" fill="currentColor">
            <text x="66" y="51" opacity="0.68">0.0017</text>
            <text x="66" y="76" opacity="0.66">Popularity</text>
            <text x="180" y="17">0.1161</text>
            <text x="180" y="76" opacity="0.66">GRU4Rec</text>
            <text x="294" y="10" fontWeight="600" fill="var(--card-accent)">0.1440</text>
            <text x="294" y="76" opacity="0.88">ItemCF</text>
          </g>
        </svg>
      </div>
    );
  }

  // Pulse 7-state FSM dot-chain SVG
  const nodes = ['FIR', 'ACK', 'INV', 'ESC', 'MIT', 'RES', 'CLS'];
  return (
    <div className="proj-visual proj-visual-diagram" aria-hidden="true">
      <svg viewBox="0 0 360 72" className="proj-svg">
        <line x1="28" y1="30" x2="332" y2="30" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.4" />
        <line className="task-cable-line" x1="28" y1="30" x2="332" y2="30" stroke="var(--card-accent)" strokeWidth="2" />
        {nodes.map((lbl, i) => {
          const cx = 28 + i * 50.6;
          const active = i === 0 || i === 4 || i === 6;
          return (
            <g key={lbl}>
              <circle
                cx={cx}
                cy={30}
                r={active ? 6 : 4.2}
                fill={i === 6 ? 'var(--card-accent)' : active ? 'currentColor' : 'var(--bg-card)'}
                stroke={i === 6 ? 'var(--card-accent)' : 'currentColor'}
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y={52}
                fontFamily="JetBrains Mono, monospace"
                fontSize="9"
                textAnchor="middle"
                fill="currentColor"
                opacity={active ? 0.92 : 0.55}
              >
                {lbl}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    if (category === 'All') return flagshipProjects;
    return flagshipProjects.filter((p) => p.category === category);
  }, [category]);

  return (
    <section id="systems" className="section">
      <div className="container">
        <div className="systems-header" data-reveal>
          <div className="section-kicker">02 / Selected Systems</div>
          <div className="systems-header-row">
            <h2 className="section-title">
              Six builds, <em>illustrated &amp; solo-first</em>
            </h2>
            <SlidingFilterTabs
              items={CATEGORY_ITEMS}
              activeValue={category}
              onChange={setCategory}
              ariaLabel="Filter projects by category"
              className="filter-row-compact"
            />
          </div>
        </div>

        <div className="projects-bento">
          {filtered.map((project) => {
            const spanClass = category === 'All' ? (BENTO_SPANS[project.id] || 'proj-span-6') : 'proj-span-6';
            return (
              <button
                key={project.id}
                type="button"
                className={`project-card ${spanClass}`}
                style={{
                  '--card-accent-light': project.accentLight,
                  '--card-accent-dark': project.accent,
                }}
                onClick={() => onSelectProject(project)}
                data-reveal
              >
                <span className="project-accent-bar" aria-hidden="true" />
                <div>
                  <div className="project-card-top">
                    <span className="project-index">
                      {project.index} / {project.year}
                    </span>
                    <span className="project-cat">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <ProjectVisual project={project} />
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
