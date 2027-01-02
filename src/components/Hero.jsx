import { useRef } from 'react';
import { ArrowDownRight, FileText, GitPullRequest, MapPin, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero({ onExploreSystems, onJumpOss, onOpenCv, onOpenTerminal }) {
  const heroRef = useRef(null);
  const magBtnRef = useRef(null);

  // Pure CSS radial mask blueprint spotlight revealing crisp '+' drafting crosshairs on hover
  const handlePointerMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    heroRef.current.style.setProperty('--spot-op', '1');
  };

  const handlePointerLeave = () => {
    heroRef.current?.style.setProperty('--spot-op', '0');
  };

  // Subtle +/-3px magnetic pull on primary CTA (fine pointers only, respects reduced motion)
  const handleMagMove = (e) => {
    if (!magBtnRef.current) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const r = magBtnRef.current.getBoundingClientRect();
    const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 3;
    const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3;
    const clamp = (v) => Math.max(-3, Math.min(3, v));
    magBtnRef.current.style.setProperty('--mag-x', `${clamp(dx).toFixed(2)}px`);
    magBtnRef.current.style.setProperty('--mag-y', `${clamp(dy).toFixed(2)}px`);
  };

  const handleMagLeave = () => {
    if (!magBtnRef.current) return;
    magBtnRef.current.style.setProperty('--mag-x', '0px');
    magBtnRef.current.style.setProperty('--mag-y', '0px');
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Blueprint crosshair layer revealed softly around the pointer */}
      <div className="hero-blueprint-reveal" aria-hidden="true" />

      <div className="container hero-inner">
        {/* Top Masthead Metadata Strip */}
        <div className="hero-masthead hero-stagger">
          <div className="hero-eyebrow">
            <span className="hero-beacon" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>
          <div className="hero-masthead-meta">
            <span>
              <MapPin size={12} />
              {profile.location}
            </span>
            <span className="hero-meta-sep">/</span>
            <span>{profile.availabilityDetail}</span>
          </div>
        </div>

        {/* Full-Width Monumental Poster Kinetic Typography with subtle scroll-linked X drift */}
        <h1 className="poster-title" aria-label="Mohith GR — systems, open source and applied ml">
          <span className="mask-line poster-row-a">
            <span className="hero-line-inner">MOHITH</span>
          </span>
          <span className="mask-line poster-row-mid">
            <span className="hero-line-inner poster-serif-bridge">
              <em>systems, open source &amp; applied ml</em>
            </span>
          </span>
          <span className="mask-line poster-row-b">
            <span className="hero-line-inner poster-gr-row">
              <span className="poster-gr-word">
                GR<span className="hero-title-accent" aria-hidden="true">.</span>
              </span>
              <span className="poster-index-note">
                CS @ Scaler SoT · BS @ IIT Madras<br />Class of 2029 · Bengaluru
              </span>
            </span>
          </span>
        </h1>

        {/* 3-Cell Asymmetric Above-the-Fold Hero Bento Strip */}
        <div className="hero-bento hero-stagger">
          {/* Cell 1: True Chromatic Duotone Portrait Plate w/ tactile paper grain */}
          <div className="hero-bento-portrait">
            <div className="portrait-grain-mat" aria-hidden="true" />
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
              <div className="portrait-caption-chip">
                <span className="portrait-sub-default">GR-0X076 · 2026</span>
                <span className="portrait-sub-hover">BLR · 12.97°N 77.59°E</span>
              </div>
            </div>
          </div>

          {/* Cell 2: Bold 10% Accent Proof Block (Click to jump straight to #oss) */}
          <button
            type="button"
            className="hero-bento-proof"
            onClick={onJumpOss}
          >
            <div className="proof-top">
              <span className="proof-tag">UPSTREAM CREDITS</span>
              <GitPullRequest size={15} />
            </div>
            <div className="proof-number">03</div>
            <div className="proof-title">SciPy v2.0.0rc1 Author List</div>
            <div className="proof-detail">
              3 merged PRs in SciPy and statsmodels fixing out-of-bounds reads and numerical edge cases.
            </div>
            <span className="proof-cta">Inspect PR Diffs →</span>
          </button>

          {/* Cell 3: Verified Stats + Primary Action Stack */}
          <div className="hero-bento-panel">
            <div className="hero-bento-summary">
              <p>
                Shipping evaluated <strong>PyTorch</strong> pipelines, solo{' '}
                <strong>Flask/SQLAlchemy</strong> backends, and a <strong>Java POSIX shell</strong>{' '}
                — built from first principles and verified against real benchmarks.
              </p>
            </div>

            <div className="hero-bento-metrics">
              <div>
                <div className="hb-val">0.8875</div>
                <div className="hb-lbl">Kaggle Private LB</div>
              </div>
              <div>
                <div className="hb-val">4,945</div>
                <div className="hb-lbl">LOC Flask Portal</div>
              </div>
              <div>
                <div className="hb-val">934</div>
                <div className="hb-lbl">LOC POSIX Shell</div>
              </div>
            </div>

            <div className="hero-cta-row">
              <button
                ref={magBtnRef}
                type="button"
                className="btn btn-primary btn-magnetic"
                onClick={onExploreSystems}
                onPointerMove={handleMagMove}
                onPointerLeave={handleMagLeave}
              >
                Explore Systems
                <ArrowDownRight size={15} className="btn-arrow-se" />
              </button>
              <button type="button" className="btn btn-ghost" onClick={onOpenCv}>
                <FileText size={14} />
                Preview CV
              </button>
              <button type="button" className="btn btn-ghost" onClick={onOpenTerminal}>
                <Terminal size={14} />
                Shell
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
