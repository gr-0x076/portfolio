# Mohith GR — Portfolio (`gr-0x076`)

Live site: **[https://gr-0x076.github.io/portfolio/](https://gr-0x076.github.io/portfolio/)**

Clean, matte architectural engineering portfolio for **Mohith GR** — CS & Data Science undergraduate at Scaler School of Technology and IIT Madras, open-source contributor to **SciPy (`v2.0.0rc1`)** and **statsmodels**.

## Highlights

- **Matte Architectural Dual Palette:** Defaults to **Stone Paper + Oxford Steel** (`#F4F1EA` / `#1D354A`) with a **Matte Graphite + Brushed Bronze** dark toggle (`#121417` / `#BFA882`) — zero neon, zero heavy 3D/WebGL overhead, fast initial paint.
- **Smooth Motion System:** Lenis inertial scrolling with explicit `data-lenis-prevent` + native touch/wheel scrolling inside every modal and drawer, plus GSAP `ScrollTrigger` and `prefers-reduced-motion` support.
- **Open-Source Ledger:** Filterable PR tracker showing exact upstream GitHub diffs and Work Journal links.
- **Solo-First 2×3 Systems Showcase & Interactive Dossiers:** Cassava Leaf Disease (`0.8875` Private LB with real training plots), Exam Management Portal (`4,945` LOC Flask), Custom POSIX Shell (`934` LOC Java), ContextMesh (hybrid RRF retrieval sandbox), Intent-Based Session Recommender (baseline ladder), and Pulse Incident Engine (playable 7-state FSM).
- **`⌘K` Command Palette & `>_` POSIX Shell:** Keyboard-first navigation plus a web shell featuring Tab longest-common-prefix completion (tribute to the Java POSIX shell) and `INK: BRASS` / `INK: SAGE` toggle.
- **1-Page Resume PDF:** Generated via [`scripts/build_resume_pdf.py`](./scripts/build_resume_pdf.py) to `public/Mohith_GR_Resume.pdf` (phone number omitted from public copy; pass `RESUME_PHONE` locally for private sends).

## Original Version

My first hand-coded HTML/CSS portfolio (October 2025) is preserved on the [`archive/v1-handcoded`](https://github.com/gr-0x076/portfolio/tree/archive/v1-handcoded) branch.

## Local Development

```bash
npm install
npm run dev
npm run build
```

Built with React 19, Vite, GSAP, Lenis, Lucide, and `cmdk`. Deployed automatically to GitHub Pages via `.github/workflows/deploy.yml`.
