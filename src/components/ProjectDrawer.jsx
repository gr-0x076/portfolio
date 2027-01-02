import { useEffect, useState } from 'react';
import { ArrowUpRight, RotateCcw, Terminal, X } from 'lucide-react';

const PULSE_TRANSITIONS = {
  FIRED: ['ACKNOWLEDGED', 'ESCALATED'],
  ACKNOWLEDGED: ['INVESTIGATING', 'ESCALATED'],
  ESCALATED: ['INVESTIGATING'],
  INVESTIGATING: ['MITIGATED', 'ESCALATED'],
  MITIGATED: ['RESOLVED', 'INVESTIGATING'],
  RESOLVED: ['CLOSED', 'INVESTIGATING'],
  CLOSED: [],
};

const ALL_PULSE_STATES = [
  'FIRED',
  'ACKNOWLEDGED',
  'ESCALATED',
  'INVESTIGATING',
  'MITIGATED',
  'RESOLVED',
  'CLOSED',
];

function PulseSimulator() {
  const [state, setState] = useState('FIRED');
  const [hasMitigation, setHasMitigation] = useState(false);
  const [hasRootCause, setHasRootCause] = useState(false);
  const [log, setLog] = useState('Incident #409 created · SHA-256 fingerprint linked · status = FIRED');
  const [stamp, setStamp] = useState({ kind: '', seq: 0 });

  const allowed = PULSE_TRANSITIONS[state] || [];

  const transitionTo = (next) => {
    if (next === 'MITIGATED' && !hasMitigation) {
      setLog(`GUARD BLOCKED: ${state} -> ${next} requires mitigationSummary. Check the box above.`);
      setStamp((prev) => ({ kind: 'reject', seq: prev.seq + 1 }));
      return;
    }
    if (next === 'RESOLVED' && !hasRootCause) {
      setLog(`GUARD BLOCKED: ${state} -> ${next} requires rootCauseCategory + description.`);
      setStamp((prev) => ({ kind: 'reject', seq: prev.seq + 1 }));
      return;
    }
    setLog(`${state} ──> ${next} · transition validated & broadcast via Socket.IO room`);
    setState(next);
    setStamp((prev) => ({ kind: 'accept', seq: prev.seq + 1 }));
  };

  return (
    <div className="sim-box">
      <div className="sim-controls">
        <label className="sim-check">
          <input
            type="checkbox"
            checked={hasMitigation}
            onChange={(e) => setHasMitigation(e.target.checked)}
          />
          mitigationSummary provided
        </label>
        <label className="sim-check">
          <input
            type="checkbox"
            checked={hasRootCause}
            onChange={(e) => setHasRootCause(e.target.checked)}
          />
          rootCauseCategory provided
        </label>
        <button
          type="button"
          className="contact-copy-btn"
          onClick={() => {
            setState('FIRED');
            setHasMitigation(false);
            setHasRootCause(false);
            setLog('Incident #409 reset · status = FIRED');
            setStamp({ kind: '', seq: 0 });
          }}
        >
          <RotateCcw size={11} />
          Reset
        </button>
      </div>

      <div className="sim-states">
        {ALL_PULSE_STATES.map((s) => {
          const isCurrent = s === state;
          const isAllowed = allowed.includes(s);
          return (
            <button
              key={s}
              type="button"
              disabled={!isAllowed && !isCurrent}
              className={`sim-state-btn ${isCurrent ? 'is-current' : ''} ${isAllowed ? 'is-allowed' : ''}`}
              onClick={() => isAllowed && transitionTo(s)}
            >
              {s}
            </button>
          );
        })}
      </div>

      <div
        key={stamp.seq}
        className={`sim-log ${stamp.kind === 'reject' ? 'is-stamp-reject' : stamp.kind === 'accept' ? 'is-stamp-accept' : ''}`}
      >
        {log}
      </div>
    </div>
  );
}

function ProofGraphStepper({ pipeline }) {
  const [idx, setIdx] = useState(0);
  const current = pipeline[idx];

  return (
    <div className="sim-box">
      <div className="sim-states">
        {pipeline.map((step, i) => (
          <button
            key={step.stage}
            type="button"
            className={`sim-state-btn ${i === idx ? 'is-current' : 'is-allowed'}`}
            onClick={() => setIdx(i)}
          >
            {step.stage} · {step.name}
          </button>
        ))}
      </div>
      <div className="sim-log">
        <strong style={{ color: 'var(--ink)' }}>
          {current.name} ({current.tool})
        </strong>
        <br />
        {current.detail}
        <br />
        <span style={{ color: 'var(--accent)' }}>&gt; {current.sample}</span>
      </div>
    </div>
  );
}

function CassavaBreakdown({ runs, perClass, plots }) {
  const [tab, setTab] = useState('plots');
  return (
    <div className="sim-box">
      <div className="sim-controls">
        <button
          type="button"
          className={`sim-state-btn ${tab === 'plots' ? 'is-current' : 'is-allowed'}`}
          onClick={() => setTab('plots')}
        >
          Training Plots
        </button>
        <button
          type="button"
          className={`sim-state-btn ${tab === 'runs' ? 'is-current' : 'is-allowed'}`}
          onClick={() => setTab('runs')}
        >
          V1 → V2 Progression
        </button>
        <button
          type="button"
          className={`sim-state-btn ${tab === 'classes' ? 'is-current' : 'is-allowed'}`}
          onClick={() => setTab('classes')}
        >
          Per-Class P / R
        </button>
      </div>

      {tab === 'plots' ? (
        <div style={{ display: 'grid', gap: 14 }}>
          <figure className="plot-figure">
            <img
              src={plots.curve}
              alt="Cassava V1 vs V2 progressive resizing training curve from 256 to 384 pixels"
              loading="lazy"
            />
            <figcaption>V1 vs V2 training curve — progressive resize 256 → 384 (bf16 AMP)</figcaption>
          </figure>
          <figure className="plot-figure">
            <img
              src={plots.cm}
              alt="Cassava V2 test confusion matrix at 0.8950 accuracy and 0.8034 macro F1"
              loading="lazy"
            />
            <figcaption>V2 local test confusion matrix — 89.50% acc, 0.8034 macro-F1 (n=3,210)</figcaption>
          </figure>
        </div>
      ) : tab === 'runs' ? (
        <div>
          {runs.map((r, i) => (
            <div key={r.label} className="bar-row">
              <div className="bar-top">
                <span style={{ color: 'var(--ink)' }}>{r.label}</span>
                <span style={{ color: i >= 3 ? 'var(--merged-ink)' : 'var(--accent)' }}>{r.tag}</span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${i >= 3 ? 'is-best' : ''}`}
                  style={{ width: `${r.score}%` }}
                />
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-faint)', marginTop: 3 }}>{r.note}</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 10 }}>
          {perClass.map((c) => (
            <div
              key={c.cls}
              style={{
                display: 'grid',
                gridTemplateColumns: '76px 76px 1fr 1fr',
                gap: 10,
                fontFamily: 'var(--font-mono)',
                fontSize: 11.5,
                paddingBottom: 8,
                borderBottom: '1px solid var(--line)',
              }}
            >
              <strong style={{ color: 'var(--ink)' }}>{c.cls}</strong>
              <span style={{ color: 'var(--ink-faint)' }}>n={c.support}</span>
              <span style={{ color: 'var(--ink-muted)' }}>V1: {c.v1}%</span>
              <span style={{ color: 'var(--merged-ink)' }}>V2: {c.v2}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RecSysBenchmarks({ benchmarks }) {
  return (
    <div className="sim-box">
      {benchmarks.map((b, i) => (
        <div key={b.label} className="bar-row">
          <div className="bar-top">
            <span style={{ color: 'var(--ink)' }}>{b.label}</span>
            <span style={{ color: i === 2 ? 'var(--merged-ink)' : 'var(--accent)' }}>
              MRR@20 {b.mrr.toFixed(4)} · R@20 {b.recall.toFixed(4)}
            </span>
          </div>
          <div className="bar-track">
            <div
              className={`bar-fill ${i === 2 ? 'is-best' : ''}`}
              style={{ width: `${b.width}%` }}
            />
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-faint)', marginTop: 3 }}>{b.note}</div>
        </div>
      ))}
      <div className="sim-log" style={{ marginTop: 10 }}>
        Chronological validation split (<strong>N = 24,968</strong>) · ItemCF decay=0.7 outperforms single-layer GRU4Rec in ultra-short sessions (77.84% ≤ 2 items).
      </div>
    </div>
  );
}

function ContextMeshSandbox() {
  const [bm25Rank, setBm25Rank] = useState(2);
  const [denseRank, setDenseRank] = useState(1);
  const k = 60;
  const rrf = (1 / (k + bm25Rank) + 1 / (k + denseRank)).toFixed(4);

  return (
    <div className="sim-box">
      <div style={{ display: 'grid', gap: 14 }}>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-dim)' }}>
          bm25_rank: <strong style={{ color: 'var(--ink)' }}>#{bm25Rank}</strong>
          <input
            type="range"
            min="1"
            max="20"
            value={bm25Rank}
            onChange={(e) => setBm25Rank(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)', marginTop: 6 }}
          />
        </label>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-dim)' }}>
          dense_rank (MiniLM): <strong style={{ color: 'var(--ink)' }}>#{denseRank}</strong>
          <input
            type="range"
            min="1"
            max="20"
            value={denseRank}
            onChange={(e) => setDenseRank(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)', marginTop: 6 }}
          />
        </label>
        <div className="sim-log">
          rrf_score = 1/(60 + {bm25Rank}) + 1/(60 + {denseRank}) ={' '}
          <strong style={{ color: 'var(--merged-ink)', fontSize: 14 }}>{rrf}</strong>
          <br />
          <span style={{ color: 'var(--ink-faint)' }}>
            RRF merges unbounded BM25 scores and cosine similarities by rank; abstention uses raw dense/BM25/SigLIP thresholds rather than normalized RRF.
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDrawer({ project, onClose, onOpenTerminal }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className="drawer-panel"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-grab-handle" aria-hidden="true" />
        <div className="drawer-top">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <button type="button" className="crumb-link" onClick={onClose}>
              Systems
            </button>
            <span className="crumb-sep" aria-hidden="true">&gt;</span>
            <span className="crumb-mid">{project.category}</span>
            <span className="crumb-sep" aria-hidden="true">&gt;</span>
            <span className="crumb-current">{project.title}</span>
          </nav>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close architecture dossier"
          >
            <X size={16} />
          </button>
        </div>

        <h2 id="drawer-project-title" className="drawer-title">
          {project.title}
        </h2>
        <p className="drawer-sub">{project.subtitle}</p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-faint)', marginTop: 10 }}>
          {project.role} · {project.event}
        </p>

        <div className="drawer-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
              Open Live App <ArrowUpRight size={13} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              Source Code <ArrowUpRight size={13} />
            </a>
          )}
          {project.notesUrl && (
            <a href={project.notesUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              Work Journal Notes <ArrowUpRight size={13} />
            </a>
          )}
          {project.interactiveType === 'shell' && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                onClose();
                onOpenTerminal();
              }}
            >
              <Terminal size={13} />
              Launch Interactive Shell
            </button>
          )}
          {!project.githubUrl && (
            <span className="badge badge-neutral">Private Academic Repo</span>
          )}
        </div>

        <div className="drawer-section">
          <div className="drawer-label">The Problem</div>
          <p style={{ color: 'var(--ink-dim)', fontSize: 15, lineHeight: 1.65 }}>{project.problem}</p>
        </div>

        {project.interactiveType === 'pulse' && (
          <div className="drawer-section">
            <div className="drawer-label">Interactive FSM Simulator (Click Allowed Transitions)</div>
            <PulseSimulator />
          </div>
        )}

        {project.interactiveType === 'proofgraph' && (
          <div className="drawer-section">
            <div className="drawer-label">Interactive 4-Gate Verification Pipeline</div>
            <ProofGraphStepper pipeline={project.pipeline} />
          </div>
        )}

        {project.interactiveType === 'cassava' && (
          <div className="drawer-section">
            <div className="drawer-label">Real Training Plots &amp; Benchmarks</div>
            <CassavaBreakdown runs={project.runs} perClass={project.perClass} plots={project.plots} />
          </div>
        )}

        {project.interactiveType === 'recsys' && (
          <div className="drawer-section">
            <div className="drawer-label">Official Baseline Ladder (Chronological Split)</div>
            <RecSysBenchmarks benchmarks={project.benchmarks} />
          </div>
        )}

        {project.interactiveType === 'contextmesh' && (
          <div className="drawer-section">
            <div className="drawer-label">Weighted Retrieval Scoring Sandbox</div>
            <ContextMeshSandbox />
          </div>
        )}

        {project.interactiveType === 'shell' && (
          <div className="drawer-section">
            <div className="drawer-label">Supported Command Patterns</div>
            <div className="sim-box" style={{ display: 'grid', gap: 10 }}>
              {project.commands.map((c) => (
                <div key={c.cmd} className="sim-log">
                  <div style={{ color: 'var(--accent)' }}>$ {c.cmd}</div>
                  <div style={{ color: 'var(--ink-faint)', marginTop: 2 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.interactiveType === 'exam-portal' && (
          <div className="drawer-section">
            <div className="drawer-label">3-Role RBAC &amp; Domain Invariants</div>
            <div className="sim-box" style={{ display: 'grid', gap: 12 }}>
              {project.rbacMatrix.map((row) => (
                <div key={row.role} className="sim-log">
                  <strong style={{ color: 'var(--ink)' }}>{row.role}</strong>
                  <div style={{ color: 'var(--ink-muted)', marginTop: 4 }}>{row.perms.join(' · ')}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="drawer-section">
          <div className="drawer-label">Engineering Highlights</div>
          <ul className="drawer-list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="drawer-section">
          <div className="drawer-label">Tradeoffs &amp; Honest Notes</div>
          <p style={{ color: 'var(--ink-dim)', fontSize: 14.5, lineHeight: 1.65 }}>{project.tradeoff}</p>
        </div>

        <div className="drawer-section">
          <div className="drawer-label">Stack</div>
          <div className="skill-tags">
            {project.stack.map((s) => (
              <span key={s} className="skill-tag">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
