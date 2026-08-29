// src/data/projects.js
// All project data — full case study content
// TODOs are marked where specific links / metrics are needed

export const projects = [
  {
    id: 'contextmesh',
    num: 'P-001',
    name: 'ContextMesh',
    tagline: 'Multimodal evidence retrieval — video, speech, images, and documents.',
    domain: 'AI / Information Retrieval',
    status: 'prototype',
    statusLabel: 'PROTOTYPE',
    year: '2025',
    context: 'Hackathon Build',
    featured: true,
    links: {
      github: 'https://github.com/gr-0x076', // TODO: replace with exact ContextMesh repo URL
      demo: null,
      video: null,
    },
    shortDesc:
      'A multimodal RAG (Retrieval-Augmented Generation) system that processes video, audio, images, and documents — connecting spoken content with visual context using timestamps, then retrieving grounded answers with provenance.',
    tech: ['Python', 'RAG', 'FAISS', 'Whisper', 'OCR', 'LLM APIs', 'LangChain', 'NLTK'],
    problem: `Most question-answering systems operate on a single modality — you give it a PDF, or a transcript, but not both simultaneously. When someone watches a lecture, a meeting recording, or a tutorial, meaning lives across all channels at once: what is being said, what is being shown, and what is being written. Answering questions accurately requires connecting these streams.`,
    approach: `ContextMesh ingests a video and breaks it into its component signals: audio is transcribed with timestamps using Whisper, on-screen text is extracted via OCR, and documents or slides are processed separately. These streams are embedded and indexed. At query time, the system retrieves the most relevant evidence across all modalities — returning a grounded answer with explicit references to where in the video the answer came from.`,
    myContribution: `I was central to the project from problem framing to final integration. My contributions included: explaining and designing the RAG architecture for the team, implementing the audio transcription pipeline with timestamp alignment, building the OCR extraction layer, integrating the retrieval and grounding logic, debugging the cross-modal alignment issues, and driving the final system to a working state. This was a collaborative build — I did not build every component in isolation — but I was the primary driver of integration and system coherence.`,
    architecture: [
      { label: 'VIDEO INPUT', type: 'input' },
      { label: 'AUDIO TRANSCRIPTION (Whisper)', type: 'process' },
      { label: 'TIMESTAMP ALIGNMENT', type: 'process' },
      { label: 'OCR / VISUAL EXTRACTION', type: 'process' },
      { label: 'DOCUMENT PROCESSING', type: 'process' },
      { label: 'EMBEDDING + INDEXING (FAISS)', type: 'process' },
      { label: 'CROSS-MODAL RETRIEVAL', type: 'retrieve' },
      { label: 'GROUNDED ANSWER + PROVENANCE', type: 'output' },
    ],
    challenges: [
      {
        title: 'Timestamp alignment across modalities',
        desc: 'Synchronizing audio transcriptions with visual frames so retrieved evidence could point to exact moments in the video required careful engineering of the timestamp metadata schema.',
      },
      {
        title: 'Cross-modal retrieval coherence',
        desc: 'Ensuring that a single query could meaningfully retrieve evidence from different sources (speech, document text, OCR) without the results being fragmented or contradictory.',
      },
      {
        title: 'Grounding and refusing fabrication',
        desc: 'Designing the system to explicitly refuse to answer when sufficient evidence was not present — rather than hallucinating an answer — was a core architectural constraint we had to enforce.',
      },
    ],
    outcome: `The system reached a working prototype state during the hackathon. It successfully retrieved grounded answers with timestamp references from multimodal video content. The provenance system worked — answers included explicit citations pointing back to the video timeline.`,
    lessons: [
      'RAG systems require careful metadata design — what you attach to chunks at index time determines what you can retrieve later.',
      'Integration is where most hackathon projects die. Clear interfaces between components matter more than individual component quality.',
      'Grounding (refusing to hallucinate) is a harder engineering problem than it looks — you need explicit confidence thresholds, not just hope the LLM behaves.',
    ],
  },

  {
    id: 'spam-classifier',
    num: 'P-002',
    name: 'SMS Spam Classifier',
    tagline: 'NLP-based text classification from preprocessing to deployment.',
    domain: 'ML / NLP',
    status: 'complete',
    statusLabel: 'COMPLETE',
    year: '2024',
    context: 'Personal Project',
    featured: false,
    links: {
      github: 'https://github.com/gr-0x076', // TODO: direct repo link
      demo: null,
      video: null,
    },
    shortDesc:
      'End-to-end SMS spam classifier built with Python: raw text preprocessing using NLTK, TF-IDF feature extraction, classification with scikit-learn, and a Streamlit interface for real-time inference.',
    tech: ['Python', 'NLTK', 'scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'TF-IDF'],
    problem: `SMS spam remains a meaningful problem — not just a toy dataset exercise. Building a classifier that correctly separates spam from legitimate messages requires handling noisy, informal, abbreviated text that bears little resemblance to clean prose.`,
    approach: `The pipeline starts with raw text cleaning: lowercasing, punctuation removal, tokenization, stopword removal, and stemming using NLTK. Features were extracted using TF-IDF. A Naive Bayes classifier was trained and evaluated on the UCI SMS Spam Collection dataset. A Streamlit app wraps the final model for interactive inference.`,
    myContribution: `Sole developer. Designed and implemented the full pipeline from raw data through preprocessing, training, evaluation, and the interactive Streamlit interface.`,
    architecture: [
      { label: 'RAW SMS TEXT', type: 'input' },
      { label: 'PREPROCESSING (NLTK)', type: 'process' },
      { label: 'TF-IDF VECTORIZATION', type: 'process' },
      { label: 'NAIVE BAYES CLASSIFIER', type: 'process' },
      { label: 'PREDICTION + CONFIDENCE', type: 'output' },
    ],
    challenges: [
      {
        title: 'Handling informal language',
        desc: 'SMS text contains abbreviations, deliberate misspellings, and unusual punctuation specifically designed to evade filters. Standard NLP pipelines need adaptation.',
      },
      {
        title: 'Class imbalance',
        desc: 'The dataset has significantly more ham than spam. Evaluating purely on accuracy is misleading — precision/recall trade-offs on the minority class matter more.',
      },
    ],
    outcome: `Model achieved strong performance on the UCI benchmark dataset. The Streamlit interface allows real-time text input and displays classification with confidence scores.`,
    lessons: [
      'Accuracy is a misleading metric on imbalanced datasets. Always look at precision, recall, and F1 per class.',
      'Text preprocessing decisions (stemming vs. lemmatization, stopword lists) have measurable impact on final model performance.',
    ],
  },

  {
    id: 'har-classifier',
    num: 'P-003',
    name: 'Human Activity Recognition',
    tagline: 'Sensor-based activity classification using the UCI HAR dataset.',
    domain: 'ML / Classification',
    status: 'complete',
    statusLabel: 'COMPLETE',
    year: '2024',
    context: 'Personal Project',
    featured: false,
    links: {
      github: 'https://github.com/gr-0x076', // TODO: direct repo link
      demo: null,
      video: null,
    },
    shortDesc:
      'Activity classification system using smartphone accelerometer and gyroscope data from the UCI HAR dataset. Trained and compared kNN and SVM classifiers, with a Streamlit app for visualization.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'kNN', 'SVM'],
    problem: `Classifying human physical activities — walking, sitting, standing, etc. — from raw sensor data is a foundational problem in mobile sensing and health technology. The challenge is transforming noisy time-series sensor signals into reliable activity labels.`,
    approach: `Used the UCI HAR dataset (accelerometer + gyroscope readings from 30 subjects). Features were pre-extracted in the dataset (time/frequency domain features). Trained and compared kNN and SVM classifiers. A Streamlit application visualizes predictions and allows exploration of the dataset.`,
    myContribution: `Sole developer. Implemented the classification pipeline, model comparison, and Streamlit interface.`,
    architecture: [
      { label: 'SENSOR DATA (Accelerometer / Gyroscope)', type: 'input' },
      { label: 'FEATURE EXTRACTION (Time + Frequency domain)', type: 'process' },
      { label: 'MODEL TRAINING (kNN / SVM)', type: 'process' },
      { label: 'ACTIVITY PREDICTION', type: 'output' },
    ],
    challenges: [
      {
        title: 'High-dimensional feature space',
        desc: 'The dataset contains 561 pre-engineered features. Understanding which features matter most required analysis before modeling.',
      },
    ],
    outcome: `Both kNN and SVM achieved strong accuracy on the benchmark dataset. SVM outperformed kNN on most activity classes. The Streamlit app provides an interactive view of predictions and class distributions.`,
    lessons: [
      'Pre-engineered features from domain experts often outperform naive raw-signal approaches for sensor data.',
      'Comparing multiple model families on the same dataset reveals trade-offs in complexity, training time, and accuracy.',
    ],
  },

  {
    id: 'trekking-app',
    num: 'P-004',
    name: 'Trekking Management App',
    tagline: 'Role-based web application for trek booking and administration.',
    domain: 'Full Stack / Web',
    status: 'complete',
    statusLabel: 'COMPLETE',
    year: '2024',
    context: 'Academic Project (MAD-1)',
    featured: false,
    links: {
      github: 'https://github.com/gr-0x076', // TODO: direct repo link
      demo: null,
      video: null,
    },
    shortDesc:
      'A Flask + SQLite web application with three distinct user roles (Admin, Trek Staff, User) implementing trek management, booking, authentication, and a Jinja2-templated frontend.',
    tech: ['Python', 'Flask', 'Jinja2', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    problem: `Trek management involves multiple actors with different permissions and views: administrators managing treks and staff, staff updating trek status and logistics, users booking and viewing their bookings. A monolithic single-role application cannot serve this complexity cleanly.`,
    approach: `Built a multi-role Flask application with session-based authentication. The Admin role can create treks, manage staff assignments, and view all bookings. Trek Staff can update trek status and manage participants. Users can browse, book, and track their treks. All data is persisted in SQLite via SQLAlchemy. Jinja2 templates provide server-rendered views per role.`,
    myContribution: `Sole developer. Designed the database schema, implemented all three roles and their permission logic, built the authentication system, and created all templates.`,
    architecture: [
      { label: 'FLASK APPLICATION', type: 'process' },
      { label: 'JINJA2 TEMPLATES', type: 'process' },
      { label: 'ROLE-BASED AUTH', type: 'process' },
      { label: 'SQLITE / SQLALCHEMY', type: 'output' },
    ],
    challenges: [
      {
        title: 'Role-based permission design',
        desc: 'Ensuring that each role only sees and can act on what it is authorized to access required careful route decoration and session validation throughout the application.',
      },
      {
        title: 'Database schema design',
        desc: 'Modeling treks, bookings, staff assignments, and users with the correct relationships required upfront schema design to avoid painful migrations later.',
      },
    ],
    outcome: `A fully functional multi-role web application demonstrating backend development, database design, authentication, and templated server-side rendering.`,
    lessons: [
      'Role-based access control is a design decision that must be planned before writing routes — retrofitting permissions is painful.',
      'SQLite is excellent for learning and prototyping; understanding its limitations (concurrency, size) is just as important as using it correctly.',
    ],
  },

  {
    id: 'titanic',
    num: 'P-005',
    name: 'Titanic Survival Analysis',
    tagline: 'Exploratory data analysis and survival prediction on the Titanic dataset.',
    domain: 'Data Analysis / ML',
    status: 'learning',
    statusLabel: 'LEARNING BUILD',
    year: '2024',
    context: 'Learning Project',
    featured: false,
    links: {
      github: 'https://github.com/gr-0x076', // TODO: direct repo link
      demo: null,
      video: null,
    },
    shortDesc:
      'Exploratory data analysis and binary classification on the classic Titanic dataset. Focused on data cleaning, feature engineering, and understanding model behavior rather than chasing leaderboard accuracy.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Seaborn'],
    problem: `The Titanic dataset is a classic entry point for tabular ML. While it is not a novel problem, it serves as a thorough exercise in data cleaning, handling missing values, feature engineering, and understanding how demographic features correlate with survival outcomes.`,
    approach: `Focused heavily on EDA: visualizing survival rates by class, sex, age group, and embarkation point. Handled missing age values using median imputation by class and sex. Engineered features (family size, title extraction from name). Trained logistic regression and decision tree classifiers.`,
    myContribution: `Sole developer. This was a deliberate learning project — the goal was understanding data preprocessing and model interpretability, not production-grade accuracy.`,
    architecture: [
      { label: 'RAW TITANIC DATA', type: 'input' },
      { label: 'EDA + VISUALIZATION', type: 'process' },
      { label: 'FEATURE ENGINEERING', type: 'process' },
      { label: 'CLASSIFICATION', type: 'output' },
    ],
    challenges: [
      {
        title: 'Missing data strategy',
        desc: 'The age column has ~20% missing values. Choosing an imputation strategy that is justified by the data (rather than arbitrary) is the real challenge.',
      },
    ],
    outcome: `Solid baseline accuracy. More importantly: a clear understanding of how to approach a new tabular dataset — EDA first, feature engineering second, modeling third.`,
    lessons: [
      'Spending 70% of project time on EDA and feature engineering is the correct proportion, not a sign of slowness.',
      'Model accuracy on a leaderboard is not the same as understanding what the model has learned.',
    ],
  },
];

export const getFeaturedProject = () => projects.find((p) => p.featured);
export const getOtherProjects = () => projects.filter((p) => !p.featured);
export const getProjectById = (id) => projects.find((p) => p.id === id);
