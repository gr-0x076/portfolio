# Mohith GR — Portfolio (`gr-0x076`)

Live site: **[https://gr-0x076.github.io/portfolio/](https://gr-0x076.github.io/portfolio/)**

Interactive engineering portfolio for **Mohith GR** — CS & Data Science undergraduate at Scaler School of Technology and IIT Madras, open-source contributor to **SciPy (`v2.0.0rc1`)** and **statsmodels**.

## Highlights

- **Real-Time WebGL Eigen-Manifold:** Lazy-loaded custom GLSL topographic iso-contour surface and spectral particles in Three.js with cursor ripple, scroll-choreographed camera rig, dynamic accent shifts, and tiered quality fallback (`HIGH / LITE / OFF`).
- **Smooth Motion System:** Lenis inertial scrolling synced to GSAP `ScrollTrigger` with masked hero reveals and `prefers-reduced-motion` support (without hiding below-the-fold text from `Ctrl+F`).
- **Open-Source Ledger:** Filterable PR tracker showing exact upstream GitHub diffs and Work Journal links.
- **Solo-First 2×3 Systems Showcase & Interactive Dossiers:** Cassava Leaf Disease (`0.8875` Private LB with real training curve & confusion matrix plots), Exam Management Portal (`4,945` LOC Flask), Custom POSIX Shell (`934` LOC Java), ContextMesh (weighted overlap retrieval sandbox), Intent-Based Session Recommender (baseline ladder), and Pulse Incident Engine (playable 7-state FSM).
- **`⌘K` Command Palette & `>_` POSIX Shell:** Keyboard-first navigation plus a web shell featuring Tab longest-common-prefix completion (tribute to the Java POSIX shell).
- **1-Page Resume PDF:** Generated cleanly via [`scripts/build_resume_pdf.py`](./scripts/build_resume_pdf.py) to `public/Mohith_GR_Resume.pdf` (phone number omitted from public copy; set `RESUME_PHONE` env var locally for private recruiter sends).

## Original Version

My first hand-coded HTML/CSS portfolio (October 2025) is preserved on the [`archive/v1-handcoded`](https://github.com/gr-0x076/portfolio/tree/archive/v1-handcoded) branch.

## Local Development

```bash
npm install
npm run dev
npm run build
```

Built with React 19, Vite, Three.js (custom GLSL), GSAP, Lenis, Lucide, and `cmdk`. Deployed automatically to GitHub Pages via `.github/workflows/deploy.yml`.
