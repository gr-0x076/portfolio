// src/sections/Profile.jsx
import useScrollReveal from '../components/useScrollReveal'

export default function Profile() {
  const ref1 = useScrollReveal()
  const ref2 = useScrollReveal()

  return (
    <section className="section about" id="about" aria-label="About Mohith">
      <div className="container">
        <div className="section-label" aria-hidden="true">
          <span className="section-label__index">01</span>
          <div className="section-label__line" />
          <span className="section-label__text">About</span>
        </div>

        <div className="about__grid">
          {/* Left: photo + quick facts */}
          <div ref={ref1} className="anim-fade-up">
            <div className="about__photo-wrap">
              {/* Placeholder avatar — replace with actual photo */}
              <div
                aria-label="Mohith's profile photo placeholder"
                style={{
                  width: 240,
                  height: 240,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-4xl)', color: 'var(--text-muted)', fontWeight: 700, lineHeight: 1 }}>
                  M
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', letterSpacing: '0.15em' }}>
                  MOHITH G R
                </span>
              </div>
              <div className="about__photo-badge">
                <span
                  className="font-mono"
                  style={{ fontSize: 'var(--text-2xs)', color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span className="status-dot status-dot--pulse" aria-hidden="true" style={{ background: 'var(--green)', width: 5, height: 5, borderRadius: '50%', flexShrink: 0 }} />
                  Open to opportunities
                </span>
              </div>
            </div>

            <div className="about__traits" style={{ marginTop: 'var(--sp-8)' }}>
              <div className="about__trait">
                <div className="about__trait-label">Focus</div>
                <div className="about__trait-value">AI / ML / RAG</div>
              </div>
              <div className="about__trait">
                <div className="about__trait-label">Also building</div>
                <div className="about__trait-value">Full-stack systems</div>
              </div>
              <div className="about__trait">
                <div className="about__trait-label">Currently practicing</div>
                <div className="about__trait-value">DSA · System Design</div>
              </div>
              <div className="about__trait">
                <div className="about__trait-label">Interested in</div>
                <div className="about__trait-value">Agentic AI · LLM Eval</div>
              </div>
            </div>
          </div>

          {/* Right: bio + education */}
          <div ref={ref2} className="anim-fade-up delay-2">
            <h2 className="section-header">
              Engineering student.<br />
              Builder by instinct.
            </h2>

            <p className="about__bio" style={{ marginTop: 'var(--sp-6)' }}>
              I'm an engineering student at <strong>Scaler School of Technology</strong> and
              simultaneously pursuing a <strong>BS in Data Science from IIT Madras</strong>.
              My work sits at the intersection of machine learning, backend systems, and
              applied AI — specifically, building things that actually retrieve, reason,
              and respond reliably.
            </p>

            <p className="about__bio">
              I got into this field the honest way: wrote bad code, debugged worse code,
              and slowly built an intuition for what makes systems work. I'm drawn to problems
              where the difficulty isn't just the algorithm — it's the architecture, the
              data pipeline, the failure modes you didn't anticipate.
            </p>

            <p className="about__bio">
              Right now I'm going deeper on <strong>RAG and agentic systems</strong>,
              practicing <strong>DSA</strong> seriously, and building projects that
              stretch what I currently understand. I don't pretend to know everything.
              I learn aggressively and ship things.
            </p>

            {/* Education cards */}
            <div className="edu-cards" role="list" aria-label="Education">
              <article className="edu-card" role="listitem">
                <div className="edu-card__indicator" aria-hidden="true" />
                <div className="edu-card__content">
                  <div className="edu-card__school">Scaler School of Technology</div>
                  <div className="edu-card__degree">B.Eng — Computer Science</div>
                  <div className="edu-card__meta">2025 – 2029 · Active</div>
                </div>
              </article>

              <article className="edu-card" role="listitem">
                <div className="edu-card__indicator" aria-hidden="true" />
                <div className="edu-card__content">
                  <div className="edu-card__school">IIT Madras</div>
                  <div className="edu-card__degree">BS — Data Science &amp; Applications</div>
                  <div className="edu-card__meta">2025 – Present · Active</div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
