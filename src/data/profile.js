export const profile = {
  name: 'Mohith GR',
  handle: 'gr-0x076',
  initials: 'MG',
  role: 'Systems, Open-Source & Applied ML Engineer',
  headlineTop: 'MOHITH',
  headlineBottom: 'GR',
  serifTag: 'systems, open source & applied ml',
  summary:
    'Second-year Computer Science and Data Science undergraduate at Scaler School of Technology and IIT Madras. Open-source contributor to SciPy (credited in v2.0.0rc1 author list, first-time contributor) and statsmodels. Builds backend web applications in Python/Flask/SQLAlchemy, POSIX systems tooling in Java, and evaluated ML pipelines. Seeking paid Software Engineering / Backend Engineering internships (Remote alongside college, or Bengaluru full-time).',
  location: 'Bengaluru, India',
  timezone: 'IST (UTC+5:30)',
  availability: 'OPEN FOR PAID SWE / BACKEND INTERNSHIPS',
  availabilityDetail: 'Remote alongside college, or Bengaluru full-time',
  email: 'grmohith06@gmail.com',
  portrait: `${import.meta.env.BASE_URL}images/mohith.webp`,
  portraitFallback: `${import.meta.env.BASE_URL}images/mohith.jpg`,
  resumePdf: `${import.meta.env.BASE_URL}Mohith_GR_Resume.pdf`,
  links: {
    github: 'https://github.com/gr-0x076',
    linkedin: 'https://www.linkedin.com/in/mohith-gr-b25a6a34b/',
    workJournal: 'https://github.com/gr-0x076/work-journal',
    ossJournal: 'https://github.com/gr-0x076/work-journal/tree/main/open-source',
    archiveV1: 'https://github.com/gr-0x076/portfolio/tree/archive/v1-handcoded',
  },
  heroStats: [
    { value: '03', label: 'Merged Upstream PRs', detail: 'SciPy (2) · statsmodels (1)' },
    { value: '0.8875', label: 'Kaggle Private LB', detail: 'Cassava ConvNeXt-Tiny (+0.33 jump)' },
    { value: '4,945', label: 'LOC Full-Stack Portal', detail: '43 routes · 10 ORM models' },
    { value: '934', label: 'LOC Java POSIX Shell', detail: 'Pipes, jobs, LCP completion' },
  ],
  marqueeItems: [
    'SCIPY v2.0.0rc1',
    'NI_FILTER_GOTO BOUNDS FIX',
    'MAHALANOBIS VI VALIDATION',
    'STATSMODELS xlogy STABILITY',
    'CONVNEXT-TINY · 0.8875 LB',
    'EXAM PORTAL · 4,945 LOC',
    'POSIX SHELL · JAVA 17',
    'ITEMCF MRR@20 · 0.1440',
    'CONTEXTMESH MULTIMODAL RAG',
    'SPACESHIP TITANIC · 0.8179 CV',
  ],
  education: [
    {
      school: 'Scaler School of Technology',
      location: 'Bengaluru, India',
      degree: 'Undergraduate Programme in Computer Science',
      period: '2025 — 2029',
      score: 'CGPA 7.50 / 10',
      coursework: 'Advanced DSA, DBMS, Operating Systems, Computer Networks, Machine Learning',
    },
    {
      school: 'Indian Institute of Technology Madras',
      location: 'Online',
      degree: 'BS in Data Science and Applications',
      period: '2025 — 2029',
      score: 'Diploma T1: 7.75 / 10 · Foundation: 8.13 / 10',
      coursework:
        'Programming, DSA, DBMS, ML Foundations & Techniques, Modern Application Dev I & II, System Commands',
    },
  ],
  skills: [
    {
      group: 'Languages',
      items: ['Python', 'Java (17)', 'SQL', 'JavaScript', 'Bash'],
    },
    {
      group: 'Backend & Web',
      items: ['Flask', 'SQLAlchemy', 'Flask-Login', 'REST APIs', 'OpenAPI 3.0', 'SQLite', 'Jinja2', 'Bootstrap 5', 'Streamlit'],
    },
    {
      group: 'Data & ML',
      items: ['NumPy', 'Pandas', 'SciPy', 'Scikit-learn', 'PyTorch', 'CatBoost', 'LightGBM', 'XGBoost', 'NLTK', 'RAG'],
    },
    {
      group: 'Tools & Testing',
      items: ['Linux', 'Git', 'GitHub', 'pytest', 'Postman'],
    },
  ],
  achievements: [
    {
      title: 'SciPy v2.0.0rc1 Release Author',
      meta: 'Mohith GR (3) +',
      detail: 'First-time contributor credited in SciPy v2.0.0rc1 release notes alongside merged statsmodels PR.',
    },
    {
      title: '130+ LeetCode Problems',
      meta: 'DSA & Algorithms',
      detail: 'Consistent algorithmic problem solving across arrays, trees, graphs, and dynamic programming.',
    },
    {
      title: 'JEE Main 2025 — 96.46%ile',
      meta: '97%ile Maths · 99/100 XII',
      detail: 'Strong mathematical foundations supporting numerical stability work in SciPy and applied ML.',
    },
    {
      title: 'NCC Certificate A — A Grade',
      meta: '4 Karnataka Battalion',
      detail: 'Leadership and discipline training under Karnataka and Goa Directorate.',
    },
  ],
  journey: [
    {
      period: '2025',
      title: 'Dual CS & Data Science Start',
      detail: 'Enrolled concurrently at Scaler School of Technology (Bengaluru) and IIT Madras BS in Data Science.',
    },
    {
      period: 'JUN 2026',
      title: 'Built a POSIX Shell in Java',
      detail: '69 commits implementing built-ins, pipelines, redirections, background job reaping, and LCP tab completion.',
    },
    {
      period: 'OCT 2026',
      title: 'First Merged SciPy PR & ContextMesh',
      detail: 'Shipped Mahalanobis VI validation (#26540) to SciPy 2.0.0 and built the ContextMesh multimodal RAG pipeline.',
    },
    {
      period: 'NOV 2026',
      title: 'NI_FILTER_GOTO Fix & statsmodels PR',
      detail: 'Merged SciPy ndimage #26674 and statsmodels #10704 (0.15.1 upcoming), with open PRs in SciPy and seaborn.',
    },
    {
      period: 'DEC 2026',
      title: 'ConvNeXt-Tiny Computer Vision',
      detail: 'Scaled Cassava Leaf Disease pipeline from 0.56 V1 LB to 0.8875 Kaggle Private LB via progressive resizing & bf16 AMP.',
    },
  ],
};
