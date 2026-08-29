// src/data/projects.js
// Source of truth for all project content.
// GitHub links use profile URL as placeholder — replace with actual repo URLs when available.

export const projects = [
  {
    id: 'contextmesh',
    missionId: 'MISSION // 001',
    num: 'P-001',
    name: 'ContextMesh',
    tagline: 'Multimodal RAG system — video, speech, images, documents.',
    oneLiner: 'A system that answers questions about video content by retrieving evidence across speech, images, and documents simultaneously.',
    domain: 'AI / Information Retrieval',
    status: 'prototype',
    statusLabel: 'PROTOTYPE',
    year: '2025',
    context: 'Hackathon',
    featured: true,
    links: {
      // TODO: replace with exact ContextMesh repository URL
      github: null,
      demo: null,
      video: null,
    },
    shortDesc:
      'A multimodal RAG system that processes video, transcribes audio with timestamps, extracts on-screen text via OCR, indexes everything into a vector store, and retrieves grounded answers with provenance — citing exactly where in the video the answer came from.',
    tech: ['Python', 'RAG', 'FAISS', 'Whisper', 'OCR', 'LangChain', 'NLTK', 'Embeddings'],
    problem: `Most question-answering systems are monomodal. Give them a PDF, they answer from the PDF. Give them a transcript, they answer from the transcript. But information in a lecture, meeting, or tutorial is never monodal — meaning is distributed across what is said, what appears on screen, and what is written. Cross-referencing these signals manually is slow and error-prone.`,
    goal: `Build a system that ingests a video and makes its full information content — audio, visual, and documentary — queryable in natural language. Answers should cite their evidence, and the system should refuse to answer when evidence is insufficient rather than hallucinate.`,
    approach: `ContextMesh breaks a video into component signals. Audio is transcribed using Whisper with timestamp metadata. On-screen text is extracted via OCR frame by frame. Documents or slides are processed separately. All content is chunked, embedded, and indexed in FAISS. At query time, retrieval runs across all modalities simultaneously; a language model synthesizes the retrieved chunks into a grounded answer with explicit source references.`,
    myContribution: `I designed the RAG architecture and explained it to the team. I implemented the audio transcription pipeline with timestamp alignment, built the OCR extraction layer, integrated the retrieval and grounding logic, and drove the final system to a working state. This was a collaborative hackathon build — not every component was built by me in isolation, but I was the primary driver of integration and overall system coherence.`,
    architecture: [
      { label: 'VIDEO INPUT', type: 'input' },
      { label: 'WHISPER — Audio Transcription + Timestamps', type: 'process' },
      { label: 'OCR — On-screen Text Extraction', type: 'process' },
      { label: 'Document / Slide Processing', type: 'process' },
      { label: 'Chunking + Embedding', type: 'process' },
      { label: 'FAISS Vector Index', type: 'process' },
      { label: 'Cross-modal Retrieval', type: 'retrieve' },
      { label: 'Grounded Answer + Source Citations', type: 'output' },
    ],
    challenges: [
      {
        title: 'Timestamp alignment',
        desc: 'Synchronizing audio transcriptions with visual frames required designing a timestamp metadata schema that survived chunking and remained useful at retrieval time.',
      },
      {
        title: 'Cross-modal retrieval coherence',
        desc: 'A single user query had to meaningfully retrieve evidence from speech, on-screen text, and documents without the results contradicting each other. Balancing retrieval weights across modalities was non-trivial.',
      },
      {
        title: 'Refusing to fabricate',
        desc: 'Building explicit anti-hallucination logic — having the system decline to answer rather than generate plausible-sounding fiction — required deliberate architectural choices, not just prompting.',
      },
    ],
    outcome: `Working prototype delivered within the hackathon window. The system successfully retrieved grounded answers with timestamp citations from multimodal video content. The provenance system worked: every answer pointed back to a specific moment in the source video.`,
    lessons: [
      'Metadata attached to chunks at index time determines retrieval quality. Design the schema before writing the ingestion pipeline.',
      'Integration is where hackathon projects die. Clear, minimal interfaces between components matter more than sophisticated individual components.',
      'Anti-hallucination is a first-class engineering concern, not a prompt-engineering afterthought.',
    ],
  },

  {
    id: 'spam-classifier',
    missionId: 'MISSION // 002',
    num: 'P-002',
    name: 'SMS Spam Classifier',
    tagline: 'End-to-end NLP pipeline — preprocessing, classification, deployment.',
    oneLiner: 'NLP pipeline that preprocesses raw SMS text, extracts TF-IDF features, and classifies spam vs. ham with a Streamlit interface.',
    domain: 'ML / NLP',
    status: 'complete',
    statusLabel: 'COMPLETE',
    year: '2024',
    context: 'Personal Project',
    featured: false,
    links: {
      github: null, // TODO: direct repo URL
      demo: null,
      video: null,
    },
    shortDesc:
      'End-to-end SMS spam classifier: raw text → NLTK preprocessing → TF-IDF vectorization → Naive Bayes classification → Streamlit interface for real-time inference. Built on the UCI SMS Spam Collection dataset.',
    tech: ['Python', 'NLTK', 'scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'TF-IDF'],
    problem: `SMS spam is a real problem that requires classifying noisy, informal, deliberately obfuscated text — abbreviations, misspellings, unusual punctuation — that standard NLP pipelines are not optimized for.`,
    goal: `Build a complete classification pipeline from raw data to interactive inference, with correct evaluation on an imbalanced dataset.`,
    approach: `Text preprocessing pipeline: lowercasing, punctuation removal, tokenization, stopword removal, stemming via NLTK. Feature extraction via TF-IDF. Naive Bayes classifier trained and evaluated on the UCI SMS Spam Collection. Evaluation used precision, recall, and F1 on the minority class (spam), not just accuracy. Wrapped in a Streamlit application for live inference.`,
    myContribution: `Sole developer. Designed and implemented the complete pipeline from data loading through preprocessing, training, evaluation, and Streamlit deployment.`,
    architecture: [
      { label: 'RAW SMS TEXT', type: 'input' },
      { label: 'NLTK Preprocessing Pipeline', type: 'process' },
      { label: 'TF-IDF Vectorization', type: 'process' },
      { label: 'Naive Bayes Classifier', type: 'process' },
      { label: 'Prediction + Confidence Score', type: 'output' },
    ],
    challenges: [
      {
        title: 'Class imbalance in evaluation',
        desc: 'Spam is the minority class (~13% of UCI dataset). Evaluating by accuracy produces misleadingly high numbers. Switching focus to precision/recall/F1 on spam specifically gave a more honest picture of model performance.',
      },
      {
        title: 'Noisy informal text',
        desc: 'SMS language includes deliberate obfuscation — "fr33 pr1ze", intentional misspellings. Standard stemming pipelines partially address this but do not fully solve it.',
      },
    ],
    outcome: `Classifier performs well on the UCI benchmark. The Streamlit interface supports real-time text input with classification and confidence output. Evaluation correctly reported per-class F1 rather than accuracy alone.`,
    lessons: [
      'On imbalanced datasets, accuracy is nearly meaningless. Always evaluate per-class precision and recall.',
      'Preprocessing decisions — stemming vs. lemmatization, which stopwords to remove — have measurable downstream impact on classification quality.',
    ],
  },

  {
    id: 'har-classifier',
    missionId: 'MISSION // 003',
    num: 'P-003',
    name: 'Activity Recognition',
    tagline: 'Sensor-based human activity classification — kNN vs. SVM.',
    oneLiner: 'Classifies six human activities from smartphone accelerometer/gyroscope data using kNN and SVM, with a Streamlit visualization app.',
    domain: 'ML / Classification',
    status: 'complete',
    statusLabel: 'COMPLETE',
    year: '2024',
    context: 'Personal Project',
    featured: false,
    links: {
      github: null, // TODO: direct repo URL
      demo: null,
      video: null,
    },
    shortDesc:
      'Classifies human physical activities (walking, sitting, standing, etc.) from UCI HAR sensor data. Trained and compared kNN and SVM classifiers across 561 time/frequency-domain features, with a Streamlit app for exploring results.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'kNN', 'SVM'],
    problem: `Classifying physical activity from raw sensor data (accelerometer + gyroscope) is a foundational sensing problem. The challenge is transforming noisy time-series signals into reliable discrete activity labels across diverse subjects.`,
    goal: `Apply classification models to the UCI HAR benchmark, compare their performance meaningfully, and understand where each model fails.`,
    approach: `UCI HAR dataset: 30 subjects, 6 activities, 561 pre-engineered time and frequency domain features from 3-axis accelerometer and gyroscope signals. Trained kNN and SVM classifiers with cross-validation. Evaluated per-class accuracy, confusion matrix, and precision/recall. Streamlit app visualizes class distributions and model predictions.`,
    myContribution: `Sole developer. Implemented classification pipeline, model comparison, evaluation analysis, and Streamlit interface.`,
    architecture: [
      { label: 'Sensor Data — Accelerometer + Gyroscope (30 subjects)', type: 'input' },
      { label: '561 Time / Frequency Domain Features (pre-engineered)', type: 'process' },
      { label: 'kNN Classifier', type: 'process' },
      { label: 'SVM Classifier', type: 'process' },
      { label: 'Activity Prediction + Confusion Matrix', type: 'output' },
    ],
    challenges: [
      {
        title: 'High-dimensional feature space',
        desc: '561 features without any dimensionality reduction. Understanding which features contribute most to classification required examining feature importance and the confusion matrix per class.',
      },
    ],
    outcome: `SVM outperformed kNN across most activity classes. Both models achieved strong benchmark accuracy. The Streamlit app provides interactive exploration of class distributions and model confusion.`,
    lessons: [
      'Expert-engineered time-series features often outperform naive raw-signal approaches for sensor classification tasks.',
      'The confusion matrix reveals which activities are structurally similar to models — walking vs. walking upstairs, for example — and this matters more than headline accuracy.',
    ],
  },

  {
    id: 'titanic',
    missionId: 'MISSION // 004',
    num: 'P-004',
    name: 'Titanic Survival Analysis',
    tagline: 'EDA, feature engineering, and binary classification.',
    oneLiner: 'Exploratory analysis and survival prediction on the Titanic dataset — focused on data cleaning and feature engineering over leaderboard accuracy.',
    domain: 'Data Analysis / ML',
    status: 'learning',
    statusLabel: 'LEARNING BUILD',
    year: '2024',
    context: 'Learning Project',
    featured: false,
    links: {
      github: null, // TODO: direct repo URL
      demo: null,
      video: null,
    },
    shortDesc:
      'EDA and binary classification on the Titanic dataset. The focus was on learning the data analysis workflow: cleaning, imputation, feature engineering, visualization, and interpretable modeling — not leaderboard optimization.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn'],
    problem: `A classic tabular ML entry point that requires real data cleaning decisions — not just loading a clean dataset and running a model. Missing values, categorical encoding, and feature engineering all require deliberate choices.`,
    goal: `Learn and apply the full tabular ML workflow: EDA → cleaning → feature engineering → modeling → evaluation. Prioritize understanding over accuracy.`,
    approach: `Heavy EDA: survival rates by passenger class, sex, age group, embarkation point. Missing age values imputed by median grouped by class and sex. Feature engineering: family size, title extraction from name field. Logistic regression and decision tree trained and compared.`,
    myContribution: `Sole developer. Deliberate learning project focused on the analysis process rather than model sophistication.`,
    architecture: [
      { label: 'Raw Titanic Dataset', type: 'input' },
      { label: 'EDA + Visualization', type: 'process' },
      { label: 'Imputation + Feature Engineering', type: 'process' },
      { label: 'Logistic Regression / Decision Tree', type: 'process' },
      { label: 'Evaluation + Interpretation', type: 'output' },
    ],
    challenges: [
      {
        title: 'Missing data strategy',
        desc: 'About 20% of age values are missing. A naive global-median fill ignores the correlation between passenger class, sex, and typical age. Group-based imputation produced a more defensible result.',
      },
    ],
    outcome: `Solid baseline accuracy. More valuably: a concrete understanding of the tabular ML workflow — how to approach data you have never seen, what to look for in EDA, and how feature engineering interacts with model behavior.`,
    lessons: [
      'EDA before modeling is not optional. Data surprises found during exploration often invalidate assumptions made while designing the model.',
      'Leaderboard accuracy is not the right optimization target for learning projects. Understanding why the model makes its predictions is.',
    ],
  },
];

export const getFeaturedProject  = () => projects.find((p) => p.featured);
export const getOtherProjects    = () => projects.filter((p) => !p.featured);
export const getProjectById      = (id) => projects.find((p) => p.id === id);
