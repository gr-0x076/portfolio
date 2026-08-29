// src/data/timeline.js
// Honest milestones — actual dates and events, no invented achievements.

export const timelineItems = [
  {
    id: 'tl-1',
    period: '2025',
    phase: 'DEPARTURE',
    title: 'Engineering begins',
    desc: 'Enrolled at Scaler School of Technology (B.Eng CS) and IIT Madras (BS Data Science). First serious encounter with programming, algorithms, and computational thinking at the same time.',
    status: 'complete',
    tags: ['Scaler SoT', 'IIT Madras'],
  },
  {
    id: 'tl-2',
    period: '2024',
    phase: 'EARLY ORBIT',
    title: 'First ML projects',
    desc: 'Built SMS Spam Classifier and Human Activity Recognition from scratch. Learned the actual ML workflow the hard way — EDA before modeling, evaluation before celebrating, data cleaning before everything.',
    status: 'complete',
    tags: ['Python', 'scikit-learn', 'NLP'],
  },
  {
    id: 'tl-3',
    period: '2025',
    phase: 'SYSTEMS CHECK',
    title: 'RAG and LLMs',
    desc: 'Started understanding Retrieval-Augmented Generation. Realized that LLMs hallucinate because retrieval is hard, not because the models are bad — and that building systems that retrieve before generating is a different engineering challenge entirely.',
    status: 'complete',
    tags: ['RAG', 'LangChain', 'FAISS', 'Embeddings'],
  },
  {
    id: 'tl-4',
    period: '2025',
    phase: 'MISSION',
    title: 'ContextMesh — Hackathon',
    desc: 'Built a multimodal RAG system: video → audio transcription → OCR → cross-modal retrieval → grounded answers with provenance. First experience driving integration on a team under real time pressure.',
    status: 'complete',
    tags: ['ContextMesh', 'Hackathon', 'Multimodal AI'],
  },
  {
    id: 'tl-5',
    period: '2025 → Now',
    phase: 'IN PROGRESS',
    title: 'Going deeper',
    desc: 'DSA practice, system design thinking, full-stack development, LLM evaluation and agentic workflows. The difference between understanding something and being able to build it reliably is the current problem.',
    status: 'active',
    tags: ['DSA', 'System Design', 'Full Stack', 'Agentic AI'],
  },
];
