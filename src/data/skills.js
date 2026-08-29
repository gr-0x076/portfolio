// src/data/skills.js

export const skillDomains = [
  {
    id: 'programming',
    title: 'Programming',
    color: 'cyan',
    skills: [
      { name: 'Python', projects: ['ContextMesh', 'Spam Classifier', 'HAR', 'Titanic', 'Trekking App'] },
      { name: 'JavaScript', projects: ['Portfolio', 'Web Projects'] },
      { name: 'C++', projects: ['DSA Practice'] },
      { name: 'Java', projects: ['DSA Practice'] },
      { name: 'SQL', projects: ['Trekking App', 'Data Analysis'] },
    ],
  },
  {
    id: 'web',
    title: 'Web',
    color: 'green',
    skills: [
      { name: 'React', projects: ['Portfolio'] },
      { name: 'Flask', projects: ['Trekking App'] },
      { name: 'HTML / CSS', projects: ['Portfolio', 'Trekking App'] },
      { name: 'Jinja2', projects: ['Trekking App'] },
      { name: 'Node.js', projects: ['Web Projects'] },
      { name: 'SQLite', projects: ['Trekking App'] },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    color: 'amber',
    skills: [
      { name: 'RAG (Retrieval-Augmented Generation)', projects: ['ContextMesh'] },
      { name: 'scikit-learn', projects: ['Spam Classifier', 'HAR', 'Titanic'] },
      { name: 'NLTK', projects: ['Spam Classifier', 'ContextMesh'] },
      { name: 'FAISS', projects: ['ContextMesh'] },
      { name: 'LangChain', projects: ['ContextMesh'] },
      { name: 'LLM APIs', projects: ['ContextMesh'] },
      { name: 'Whisper (ASR)', projects: ['ContextMesh'] },
      { name: 'OCR', projects: ['ContextMesh'] },
      { name: 'Embeddings', projects: ['ContextMesh'] },
      { name: 'Streamlit', projects: ['Spam Classifier', 'HAR'] },
    ],
  },
  {
    id: 'data',
    title: 'Data',
    color: 'cyan',
    skills: [
      { name: 'Pandas', projects: ['Spam Classifier', 'HAR', 'Titanic'] },
      { name: 'NumPy', projects: ['Spam Classifier', 'HAR', 'Titanic'] },
      { name: 'Matplotlib / Seaborn', projects: ['Titanic', 'HAR'] },
      { name: 'SQL / SQLite', projects: ['Trekking App'] },
    ],
  },
  {
    id: 'dsa',
    title: 'DSA',
    color: 'green',
    skills: [
      { name: 'Arrays & Hashing', projects: [] },
      { name: 'Binary Search', projects: [] },
      { name: 'Linked Lists', projects: [] },
      { name: 'Trees & BST', projects: [] },
      { name: 'Graphs (BFS/DFS)', projects: [] },
      { name: 'Dynamic Programming', projects: [] },
      { name: 'Recursion & Backtracking', projects: [] },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Environment',
    color: 'muted',
    skills: [
      { name: 'Git / GitHub', projects: ['All Projects'] },
      { name: 'VS Code', projects: ['All Projects'] },
      { name: 'Linux / WSL', projects: ['Development'] },
      { name: 'Vite', projects: ['Portfolio'] },
    ],
  },
];
