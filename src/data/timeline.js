// src/data/timeline.js
// Technical journey milestones — honest progression

export const timelineItems = [
  {
    id: 't1',
    date: '2025',
    title: 'Scaler School of Technology',
    desc: 'Started B.Eng in Computer Science. First serious exposure to structured programming, data structures, and software engineering fundamentals.',
    status: 'active',
    tags: ['Education', 'CS Fundamentals'],
  },
  {
    id: 't2',
    date: '2025',
    title: 'IIT Madras — BS Data Science',
    desc: 'Enrolled in the BS program. Began developing a systematic understanding of data, statistics, and computational thinking alongside engineering coursework.',
    status: 'active',
    tags: ['Education', 'Data Science'],
  },
  {
    id: 't3',
    date: '2024',
    title: 'First Python Projects',
    desc: 'Built the Spam Classifier and Human Activity Recognition systems. First real experience with the full ML pipeline: data → preprocessing → training → evaluation. Discovered that data cleaning takes longer than modeling.',
    status: 'complete',
    tags: ['Machine Learning', 'Python', 'NLP'],
  },
  {
    id: 't4',
    date: '2024',
    title: 'Backend Development — Flask',
    desc: 'Built the Trekking Management Application for MAD-1. First time designing a multi-role system with authentication, database modeling, and server-side rendering. Learned that architecture decisions made on day one echo through the entire project.',
    status: 'complete',
    tags: ['Flask', 'Backend', 'SQLite'],
  },
  {
    id: 't5',
    date: '2025',
    title: 'Discovery of RAG',
    desc: 'Started exploring Retrieval-Augmented Generation. Understood that LLMs hallucinate because they lack grounded retrieval — and that building systems that retrieve before generating is a different engineering problem than fine-tuning models.',
    status: 'complete',
    tags: ['RAG', 'AI', 'LLMs'],
  },
  {
    id: 't6',
    date: '2025',
    title: 'ContextMesh — Hackathon',
    desc: 'Built a multimodal RAG system connecting video, audio, images, and documents. First experience operating under time pressure, driving integration across a team, and debugging a system where every component affects every other component.',
    status: 'complete',
    tags: ['ContextMesh', 'RAG', 'Hackathon', 'Multimodal AI'],
  },
  {
    id: 't7',
    date: '2025 → Now',
    title: 'Current: Going Deeper',
    desc: 'DSA practice, system design, LLM evaluation, agentic workflows, and full-stack development. The phase of going from "I understand this concept" to "I can build this reliably." The build-debug-ship cycle.',
    status: 'active',
    tags: ['DSA', 'System Design', 'Agentic AI', 'Full Stack'],
  },
];
