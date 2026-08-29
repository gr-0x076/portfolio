// src/sections/Profile.jsx  (About section — short version)
import useScrollReveal from '../components/useScrollReveal'

const FACTS = [
  { key: 'Currently',     val: 'Building AI/ML projects, practicing DSA, learning system design' },
  { key: 'Looking for',   val: 'Engineering internships, hackathon teams, interesting problems' },
  { key: 'Also into',     val: 'Running, films, reading' },
  { key: 'Reach me at',   val: 'grmohith06@gmail.com' },
]

export default function Profile() {
  const bodyRef  = useScrollReveal()
  const sideRef  = useScrollReveal()

  return (
    <section className="section about" id="about" aria-label="About Mohith">
      <div className="container">
        <div className="section-label">
          <span className="section-label__num">04</span>
          <div className="section-label__sep" aria-hidden="true" />
          <span className="section-label__text">About</span>
        </div>

        <div className="about__grid">
          {/* Left — bio */}
          <div ref={bodyRef} className="about__body">
            <h2 className="section-header" style={{ marginBottom: 'var(--sp-6)' }}>
              Engineering student.<br />Builder by instinct.
            </h2>

            <p className="about__bio">
              I'm studying at <strong>Scaler School of Technology</strong> (B.Eng CS)
              and simultaneously pursuing a <strong>BS in Data Science at IIT Madras</strong>.
              I started writing code, broke things, debugged them, and slowly
              developed an intuition for how systems work — and more importantly, why they fail.
            </p>

            <p className="about__bio">
              My work sits at the intersection of <strong>machine learning, retrieval systems,
              and backend engineering</strong>. I'm drawn to problems where the difficulty
              isn't just the algorithm — it's the architecture, the data pipeline, and the
              failure modes you didn't see coming.
            </p>

            <div className="about__facts" role="list">
              {FACTS.map(({ key, val }) => (
                <div key={key} className="about__fact" role="listitem">
                  <span className="about__fact-key">{key}</span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — education sidebar */}
          <div ref={sideRef} className="about__sidebar">
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--text-muted)',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: 'var(--sp-4)',
              }}
            >
              Education
            </div>

            <article className="edu-card" aria-label="Scaler School of Technology">
              <div className="edu-card__bar" aria-hidden="true" />
              <div>
                <div className="edu-card__school">Scaler School of Technology</div>
                <div className="edu-card__degree">B.Eng — Computer Science</div>
                <div className="edu-card__period">2025 – 2029 · Active</div>
              </div>
            </article>

            <article className="edu-card" aria-label="IIT Madras">
              <div className="edu-card__bar" aria-hidden="true" />
              <div>
                <div className="edu-card__school">IIT Madras</div>
                <div className="edu-card__degree">BS — Data Science &amp; Applications</div>
                <div className="edu-card__period">2025 – Present · Active</div>
              </div>
            </article>

            {/* Status badge */}
            <div
              style={{
                marginTop: 'var(--sp-5)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--sp-2)',
              }}
            >
              <span
                className="dot dot--pulse"
                style={{ background: 'var(--green)', width: 6, height: 6 }}
                aria-hidden="true"
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                Open to opportunities
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
