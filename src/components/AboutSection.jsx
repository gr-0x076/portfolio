import { profile } from '../data/profile';

const CREDENTIALS = [
  { value: '130+', label: 'LeetCode Solved', sub: 'DSA · Graphs · DP' },
  { value: '96.46%ile', label: 'JEE Main 2025', sub: '97%ile Mathematics' },
  { value: '99 / 100', label: 'Class XII Maths', sub: 'Board Distinction' },
  { value: 'A Grade', label: 'NCC Certificate A', sub: '4 Karnataka Battalion' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-top-kicker" data-reveal>
          <div className="section-kicker">04 / Trajectory &amp; Stack</div>
          <h2 className="section-title">
            Built from <em>first principles</em>
          </h2>
        </div>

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

        {/* Sleek Horizontal Credential Ribbon (no duplicated hero metrics!) */}
        <div className="credential-ribbon" aria-label="Additional credentials" data-reveal>
          {CREDENTIALS.map((c) => (
            <div key={c.label} className="credential-cell">
              <div className="credential-val">{c.value}</div>
              <div className="credential-lbl">{c.label}</div>
              <div className="credential-sub">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
