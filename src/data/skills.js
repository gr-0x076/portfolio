// src/data/skills.js
// Evidence-based only. Every technology listed is used in at least one project above.
// No C++, no Java — not sufficiently used to warrant portfolio display.
// No standalone DSA block — DSA practice is real but isn't demonstrated in a project.

export const skillDomains = [
  {
    id: 'languages',
    title: 'Languages',
    accent: 'blue',
    skills: [
      {
        name: 'Python',
        note: 'Primary language',
        projects: ['ContextMesh', 'SMS Classifier', 'Activity Recognition', 'Titanic'],
      },
      {
        name: 'JavaScript',
        note: 'Web / frontend',
        projects: ['This portfolio'],
      },
      {
        name: 'HTML & CSS',
        note: 'Structure and styling',
        projects: ['This portfolio'],
      },
      {
        name: 'SQL',
        note: 'Queries and data access',
        projects: ['Data analysis work'],
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    accent: 'blue',
    skills: [
      {
        name: 'RAG (Retrieval-Augmented Generation)',
        note: 'Architecture + implementation',
        projects: ['ContextMesh'],
      },
      {
        name: 'scikit-learn',
        note: 'Classification, evaluation',
        projects: ['SMS Classifier', 'Activity Recognition', 'Titanic'],
      },
      {
        name: 'NLTK',
        note: 'Text preprocessing',
        projects: ['SMS Classifier', 'ContextMesh'],
      },
      {
        name: 'FAISS',
        note: 'Vector similarity search',
        projects: ['ContextMesh'],
      },
      {
        name: 'LangChain',
        note: 'LLM orchestration',
        projects: ['ContextMesh'],
      },
      {
        name: 'Embeddings',
        note: 'Text vectorization',
        projects: ['ContextMesh'],
      },
      {
        name: 'Whisper',
        note: 'Audio transcription',
        projects: ['ContextMesh'],
      },
      {
        name: 'Streamlit',
        note: 'ML app interfaces',
        projects: ['SMS Classifier', 'Activity Recognition'],
      },
    ],
  },
  {
    id: 'data',
    title: 'Data',
    accent: 'amber',
    skills: [
      {
        name: 'Pandas',
        note: 'Data manipulation',
        projects: ['SMS Classifier', 'Activity Recognition', 'Titanic'],
      },
      {
        name: 'NumPy',
        note: 'Numerical computing',
        projects: ['SMS Classifier', 'Activity Recognition', 'Titanic'],
      },
      {
        name: 'Matplotlib / Seaborn',
        note: 'Visualization',
        projects: ['Titanic', 'Activity Recognition'],
      },
    ],
  },
  {
    id: 'web',
    title: 'Web / Backend',
    accent: 'green',
    skills: [
      {
        name: 'React',
        note: 'Component-based UI',
        projects: ['This portfolio'],
      },
      {
        name: 'Flask',
        note: 'Python web framework',
        projects: ['Past backend projects'],
      },
      {
        name: 'REST APIs',
        note: 'HTTP interface design',
        projects: ['Backend work'],
      },
      {
        name: 'SQLite',
        note: 'Embedded database',
        projects: ['Backend projects'],
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'muted',
    skills: [
      {
        name: 'Git & GitHub',
        note: 'Version control',
        projects: ['All projects'],
      },
      {
        name: 'Linux / WSL',
        note: 'Dev environment',
        projects: ['All projects'],
      },
      {
        name: 'VS Code',
        note: 'Editor',
        projects: ['All projects'],
      },
    ],
  },
];
