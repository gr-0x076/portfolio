import { useRef } from 'react';
import { ArrowDownRight, FileText, MapPin, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero({ onExploreSystems, onOpenCv, onOpenTerminal }) {
  const cardRef = useRef(null);

  const handleCardMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${py * -9}deg)`;
  };

  const handleCardReset = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow hero-stagger">
              <span className="hero-beacon" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-title" aria-label="Mohith GR">
              <span className="mask-line">
                <span className="hero-line-inner">{profile.headlineTop}</span>
              </span>
              <span className="mask-line">
                <span className="hero-line-inner hero-title-row">
                  <span>{profile.headlineBottom}</span>
                  <span className="hero-title-accent" aria-hidden="true">.</span>
                </span>
              </span>
            </h1>

            <p className="hero-serif-tag hero-stagger">{profile.serifTag}</p>

            <p className="hero-summary hero-stagger">
              Second-year CS &amp; Data Science undergraduate at{' '}
              <strong>Scaler School of Technology</strong> and <strong>IIT Madras</strong>.
              Credited in <strong>SciPy v2.0.0rc1</strong> and <strong>statsmodels</strong> —
              building backend systems, POSIX tooling, and evaluated ML pipelines.
            </p>

            <div className="hero-cta-row hero-stagger">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onExploreSystems}
                data-cursor="VIEW"
              >
                Explore Systems
                <ArrowDownRight size={16} />
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={onOpenCv}
                data-cursor="CV"
              >
                <FileText size={15} />
                Preview CV
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={onOpenTerminal}
                data-cursor="RUN"
              >
                <Terminal size={15} />
                Boot Shell
              </button>
            </div>

            <div className="hero-meta-inline hero-stagger">
              <span>
                <MapPin size={12} />
                {profile.location}
              </span>
              <span>{profile.availabilityDetail}</span>
            </div>
          </div>

          <div
            ref={cardRef}
            className="portrait-frame hero-stagger"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardReset}
            data-cursor="ME"
          >
            <span className="reticle reticle-tl" aria-hidden="true" />
            <span className="reticle reticle-tr" aria-hidden="true" />
            <span className="reticle reticle-bl" aria-hidden="true" />
            <span className="reticle reticle-br" aria-hidden="true" />

            <div className="portrait-inner">
              <picture>
                <source srcSet={profile.portrait} type="image/webp" />
                <img
                  src={profile.portraitFallback}
                  alt="Monochrome studio portrait of Mohith GR"
                  className="portrait-img"
                  loading="eager"
                />
              </picture>
              <div className="portrait-scan" aria-hidden="true" />
              <div className="portrait-hud">
                <div>
                  <div className="portrait-hud-name">{profile.name}</div>
                  <div className="portrait-hud-sub portrait-sub-default">gr-0x076 · 2026</div>
                  <div className="portrait-hud-sub portrait-sub-hover">BLR · 12.97°N 77.59°E</div>
                </div>
                <div className="portrait-hud-badge">SCIPY 2.0</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats hero-stagger" aria-label="Verified engineering highlights">
          {profile.heroStats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <div className="hero-stat-value">{stat.value}</div>
              <div className="hero-stat-label">{stat.label}</div>
              <div className="hero-stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
