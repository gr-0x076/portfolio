import { useRef } from 'react';
import { ArrowDownRight, FileText, GitPullRequest, MapPin, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero({ onExploreSystems, onJumpOss, onOpenCv, onOpenTerminal }) {
  const heroRef = useRef(null);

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

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Hidden SVG filters for true chromatic poster duotone portraits (Vermilion / Copper + Warm Paper) */}
      <svg className="sr-only" aria-hidden="true" focusable="false">
        <defs>
          <filter id="mg-duotone-light" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.42 0.72 0.96" />
              <feFuncG type="table" tableValues="0.11 0.30 0.93" />
              <feFuncB type="table" tableValues="0.05 0.19 0.89" />
            </feComponentTransfer>
          </filter>
          <filter id="mg-duotone-dark" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.27 0.78 0.95" />
              <feFuncG type="table" tableValues="0.09 0.38 0.91" />
              <feFuncB type="table" tableValues="0.05 0.22 0.85" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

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
                CS @ Scaler SoT<br />BS Data Science @ IIT Madras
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
                  alt="Duotone portrait of Mohith GR"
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
              2 merged SciPy fixes (ndimage &amp; spatial.distance) + statsmodels #10704.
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
              <button type="button" className="btn btn-primary" onClick={onExploreSystems}>
                Explore Systems
                <ArrowDownRight size={15} />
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
