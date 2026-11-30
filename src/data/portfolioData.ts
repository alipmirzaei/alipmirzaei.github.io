import { FeaturedRepo, ResearchInterest, AcademicDegree, TechStackCategory, ContactChannel } from '../types';
import pinnedReposPayload from './pinnedRepos.json';
import { normalizeIconType } from './repoTheme';

export const BIO_DATA = {
  name: 'Ali Mirzaei',
  headline: 'AI & Data Science Researcher',
  subheadline: 'Passionate about extracting strategic value from data and engineering autonomous machine learning systems.',
  educationSummary: 'Graduate student in Data Mining at Shahid Beheshti University (SBU), with a B.Sc. in Computer Science from Ferdowsi University of Mashhad (FUM).',
  website: 'https://alipmirzaei.github.io',
  websiteDisplay: 'alipmirzaei.github.io',
  email: 'alipmirzaei@gmail.com',
  emailUrl: 'mailto:alipmirzaei@gmail.com',
  github: 'https://github.com/alipmirzaei',
  githubUsername: 'alipmirzaei',
  linkedin: 'https://linkedin.com/in/alipmirzaei',
  linkedinUsername: 'alipmirzaei',
  telegram: 'https://t.me/alipmirzaei',
  telegramUsername: 'alipmirzaei',
};

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: 'interest-01',
    code: 'INT_01',
    title: 'Time-Series & Anomaly Detection',
    summary: 'Multi-horizon temporal forecasting, seasonal trend decomposition, and deep autoencoders for anomaly detection in continuous signals.',
    details: [
      'Multi-horizon sequence modeling using Autoformer and recurrent networks',
      'Continuous physiological & telemetry signal anomaly detection with Deep Autoencoders',
      'Non-stationary distribution shift adaptation and seasonal decomposition',
    ],
    icon: 'timeline',
  },
  {
    id: 'interest-02',
    code: 'INT_02',
    title: 'Deep Neural Architectures & Vision',
    summary: 'Comparative analysis of Vision Transformers (ViT) vs. modern CNN backbones, semantic segmentation, and object detection.',
    details: [
      'Empirical benchmarking of Vision Transformer self-attention vs CNN inductive biases',
      'Fine-grained visual classification under real-world domain distributions',
      'Robust data augmentation pipelines using Albumentations',
    ],
    icon: 'vision',
  },
  {
    id: 'interest-03',
    code: 'INT_03',
    title: 'Agentic AI & LLMs',
    summary: 'Autonomous multi-agent orchestration, LangGraph workflows, Retrieval-Augmented Generation (RAG), and parameter-efficient fine-tuning (LoRA).',
    details: [
      'Parameter-efficient fine-tuning (PEFT/LoRA) on foundational transformer architectures',
      'Hybrid Retrieval-Augmented Generation (RAG) with grounded documentation citations',
      'Autonomous multi-step sequential reasoning, tool routing, and agent DAG workflows',
    ],
    icon: 'agent',
  },
  {
    id: 'interest-04',
    code: 'INT_04',
    title: 'Data Engineering',
    summary: 'High-performance data processing pipelines, statistical machine learning, and interactive analytics.',
    details: [
      'High-throughput data extraction, transformation, and feature engineering',
      'Statistical machine learning modeling and scientific computing with SciPy/Pandas',
      'Reproducible machine learning pipelines and structured experiment tracking',
    ],
    icon: 'data',
  },
];

export const PINNED_SYNC_META = {
  username: pinnedReposPayload.username,
  syncedAt: pinnedReposPayload.syncedAt,
  source: pinnedReposPayload.source,
};

export const FEATURED_REPOSITORIES: FeaturedRepo[] = pinnedReposPayload.repositories.map((repo) => ({
  ...repo,
  iconType: normalizeIconType(repo.iconType),
}));

export const TECH_STACK: TechStackCategory[] = [
  {
    id: 'ml-dl',
    key: '> MACHINE_LEARNING_&_DEEP_LEARNING',
    title: 'Machine Learning & Deep Learning',
    items: ['PyTorch', 'Vision Transformers (ViT)', 'ResNet / CNNs', 'Deep Autoencoders', 'Autoformer', 'LSTM / GRU', 'Scikit-learn', 'Albumentations'],
    skills: [
      { name: 'PyTorch / Neural Network Design', level: 96, tag: 'CORE' },
      { name: 'Vision Transformers (ViT) & CNNs', level: 93, tag: 'VISION' },
      { name: 'Autoencoders & Signal Reconstruction', level: 91, tag: 'MODELS' },
      { name: 'Scikit-learn & Statistical Modeling', level: 94, tag: 'ML' },
    ],
    description: 'Specializing in neural architecture design, loss optimization, fine-grained computer vision, and deep representation learning.',
  },
  {
    id: 'llm-agents',
    key: '> LLMS_PEFT_&_AGENTIC_AI',
    title: 'LLMs, PEFT & Agentic AI',
    items: ['Hugging Face Transformers', 'Custom LoRA / PEFT', 'LangGraph', 'Vector Search & RAG', 'Multi-Agent Orchestration', 'Prompt Engineering'],
    skills: [
      { name: 'Custom LoRA & Parameter-Efficient Fine-Tuning', level: 94, tag: 'PEFT' },
      { name: 'Vector Search & Grounded RAG Systems', level: 92, tag: 'RAG' },
      { name: 'LangGraph & Autonomous Agentic DAGs', level: 90, tag: 'AGENTS' },
      { name: 'Transformers & HuggingFace Ecosystem', level: 93, tag: 'NLP' },
    ],
    description: 'Engineering parameter-efficient model adaptations (LoRA), grounded retrieval pipelines, and autonomous multi-agent task execution systems.',
  },
  {
    id: 'time-series',
    key: '> TIME_SERIES_&_SCIENTIFIC_COMPUTING',
    title: 'Time-Series & Scientific Computing',
    items: ['Multi-Horizon Forecasting', 'Autoformer & Recurrent Nets', 'Anomaly Detection', 'SciPy Signal Processing', 'NumPy', 'Pandas'],
    skills: [
      { name: 'Multi-Horizon Sequence Forecasting', level: 95, tag: 'FORECAST' },
      { name: 'Signal Anomaly Detection & Autoencoders', level: 93, tag: 'SIGNALS' },
      { name: 'NumPy / SciPy Numerical Computing', level: 96, tag: 'SCIENTIFIC' },
      { name: 'Pandas & High-Throughput Data Prep', level: 95, tag: 'DATA' },
    ],
    description: 'Modeling non-stationary dynamic signals, physiological time-series anomaly detection, and long-range probabilistic forecasting.',
  },
  {
    id: 'algorithms-search',
    key: '> ALGORITHMS_AI_SEARCH_&_SYSTEMS',
    title: 'Algorithms, AI Search & Systems',
    items: ['Monte Carlo Tree Search (MCTS)', 'AI Planning & Graph Search', 'Data Structures & Algorithms', 'Python 3.11+', 'Git', 'Linux'],
    skills: [
      { name: 'Monte Carlo Tree Search & AI Planning', level: 92, tag: 'SEARCH' },
      { name: 'Advanced Algorithms & Data Structures', level: 95, tag: 'THEORY' },
      { name: 'Python Scientific Ecosystem', level: 98, tag: 'RUNTIME' },
      { name: 'Git & Linux Development Environments', level: 90, tag: 'SYSTEMS' },
    ],
    description: 'Deep foundations in theoretical computer science, heuristic decision-making, adversarial game search, and performant algorithmic design.',
  },
];

export const ACADEMIC_HISTORY: AcademicDegree[] = [
  {
    degree: 'M.Sc. in Data Mining',
    institution: 'Shahid Beheshti University (SBU)',
    shortCode: 'SBU_M.SC',
    period: '2025 — Present',
    status: 'ACTIVE_RESEARCH',
    description: 'Graduate research focused on empirical deep learning architectures, time-series anomaly detection, parameter-efficient fine-tuning (PEFT), and autonomous retrieval systems.',
    details: [
      'Deep Vision Architectures: Empirical benchmarking of Vision Transformers (ViT) vs. Convolutional Backbones (ResNet-50) for fine-grained image classification.',
      'Parameter-Efficient Adaptation: Developing custom low-rank adaptation layers (LoRA) on Transformer backbones, reducing trainable parameters to <1% while preserving performance.',
      'Signal Reconstruction & Anomaly Detection: Constructing 1D Convolutional Autoencoders for continuous ECG waveform anomaly detection (98.2% ROC-AUC).',
      'Multi-Horizon Sequence Forecasting: Evaluating Autoformer sub-series auto-correlation mechanisms against recurrent architectures (LSTM/GRU) for long-sequence horizons.',
      'Agentic Systems & Information Retrieval: Engineering document retrieval-augmented generation (RAG) pipelines and documentation search assistants (LibPilot).',
    ],
  },
  {
    degree: 'B.Sc. in Computer Science',
    institution: 'Ferdowsi University of Mashhad (FUM)',
    shortCode: 'FUM_B.SC',
    period: '2020 — 2025',
    status: 'COMPLETED',
    description: 'Rigorous theoretical foundations in computer science, advanced algorithm design, discrete mathematics, linear algebra, probability, and adversarial heuristic search.',
    details: [
      'Game AI & Heuristic Planning: Formulating and deploying Monte Carlo Tree Search (MCTS) with UCT heuristic exploration for multi-agent adversarial games.',
      'Algorithmic & Systems Foundation: Advanced Algorithms, Data Structures, Theory of Computation, Graph Theory, and Software Architecture.',
      'Applied Mathematics: Linear Algebra, Multivariate Calculus, Convex Optimization, and Statistical Inference.',
    ],
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    name: 'EMAIL',
    value: 'alipmirzaei@gmail.com',
    url: 'mailto:alipmirzaei@gmail.com',
    isEmail: true,
    actionLabel: 'COPY / SEND',
  },
  {
    name: 'LINKEDIN',
    value: 'linkedin.com/in/alipmirzaei',
    url: 'https://linkedin.com/in/alipmirzaei',
    actionLabel: 'CONNECT',
  },
  {
    name: 'GITHUB',
    value: 'github.com/alipmirzaei',
    url: 'https://github.com/alipmirzaei',
    actionLabel: 'INSPECT_REPOS',
  },
  {
    name: 'TELEGRAM',
    value: 't.me/alipmirzaei',
    url: 'https://t.me/alipmirzaei',
    actionLabel: 'DIRECT_CHAT',
  },
];
