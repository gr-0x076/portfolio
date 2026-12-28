# Mohith GR — Portfolio (`gr-0x076`)

Live site: **[https://gr-0x076.github.io/portfolio/](https://gr-0x076.github.io/portfolio/)**

Interactive engineering portfolio for **Mohith GR** — CS & Data Science undergraduate at Scaler School of Technology and IIT Madras, open-source contributor to **SciPy (`v2.0.0rc1`)** and **statsmodels**.

## Highlights

- **Real-Time WebGL Eigen-Manifold:** Custom GLSL topographic iso-contour surface and spectral particles in Three.js with cursor ripple, scroll-choreographed camera rig, dynamic accent shifts, and tiered quality fallback (`HIGH / LITE / OFF`).
- **Smooth Motion System:** Lenis inertial scrolling synced to GSAP `ScrollTrigger` with masked line-by-line typography reveals and `prefers-reduced-motion` support.
- **Open-Source Ledger:** Filterable PR tracker with expandable code diffs and links to upstream PRs and engineering logs.
- **Interactive System Dossiers:** Click any flagship project for a live architecture breakdown — including a playable **Pulse Incident Engine FSM**, **Cassava V1 → V2** benchmark & per-class metrics, **ProofGraph 4-gate pipeline**, and **ContextMesh** weighted retrieval sandbox.
- **`⌘K` Command Palette & `>_` POSIX Shell:** Keyboard-first navigation plus a web shell featuring Tab longest-common-prefix completion (tribute to the Java POSIX shell).
- **Printable CV Modal:** Instant preview & Print-to-PDF resume view.

## Original Version

My very first hand-coded HTML/CSS portfolio (October 2025) is preserved on the [`archive/v1-handcoded`](https://github.com/gr-0x076/portfolio/tree/archive/v1-handcoded) branch.

## Local Development

```bash
npm install
npm run dev
npm run build
```

Built with React 19, Vite, Three.js (custom GLSL), GSAP, Lenis, Lucide, and `cmdk`. Deployed automatically to GitHub Pages via `.github/workflows/deploy.yml`.
