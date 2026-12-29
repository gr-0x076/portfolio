import { profile } from '../data/profile';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section-header" data-reveal>
          <div>
            <div className="section-kicker">04 / Trajectory &amp; Stack</div>
            <h2 className="section-title">
              Built from <em>first principles</em>
            </h2>
          </div>
          <p className="section-note">
            Two concurrent CS &amp; Data Science programmes, grounded in upstream open-source code
            review, testing discipline, and readable engineering.
          </p>
        </header>

        <div className="about-grid">
          <div data-reveal>
            <p className="about-prose">
              I started by hand-coding my very first HTML/CSS portfolio in late 2025. A year later,
              I&apos;m shipping merged bug fixes to <strong>SciPy</strong> and{' '}
              <strong>statsmodels</strong>, building a solo 4,945-line <strong>Flask</strong> exam
              portal and a <strong>Java POSIX shell</strong>, and evaluating PyTorch vision and
              recommender pipelines honestly against held-out splits.
            </p>
            <p className="about-prose" style={{ marginTop: 16 }}>
              Outside pure engineering, I enjoy visual editing and design craft — which is why I
              care as much about how a system <strong>feels and reads</strong> as how cleanly it
              handles edge cases under load.
            </p>

            <div className="timeline">
              {profile.journey.map((step) => (
                <div key={step.period} className="timeline-item">
                  <div className="timeline-period">{step.period}</div>
                  <div className="timeline-title">{step.title}</div>
                  <div className="timeline-detail">{step.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal>
            <div className="info-panel">
              <div className="info-panel-title">Education</div>
              {profile.education.map((edu) => (
                <div key={edu.school} className="edu-item">
                  <div className="edu-top">
                    <div className="edu-school">{edu.school}</div>
                    <div className="edu-period">{edu.period}</div>
                  </div>
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-score">{edu.score}</div>
                  <div className="edu-courses">{edu.coursework}</div>
                </div>
              ))}
            </div>

            <div className="info-panel" style={{ marginBottom: 0 }}>
              <div className="info-panel-title">Technical Toolkit</div>
              <div className="skills-groups">
                {profile.skills.map((grp) => (
                  <div key={grp.group}>
                    <div className="skill-group-label">{grp.group}</div>
                    <div className="skill-tags">
                      {grp.items.map((item) => (
                        <span key={item} className="skill-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bento-grid" aria-label="Credentials and milestones" data-reveal>
          {profile.achievements.map((ach) => (
            <div key={ach.title} className={`bento-cell ${ach.span}`}>
              <div className="bento-eyebrow">{ach.eyebrow}</div>
              <div className="bento-value">{ach.value}</div>
              <div className="bento-title">{ach.title}</div>
              <div className="bento-detail">{ach.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
