import projectFallback from '$lib/assets/images/404.webp';

export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  role: string;
  year: string;
  type: string;
  technologies: string[];
  href: string;
  image: string;
  details: string;
  category: string;
  gallery: string[];
  ownership: string;
  team: string;
  demoUrl: string | null;
  repositoryUrl: string | null;
  responsibilities: string[];
  features: string[];
  impacts: string[];
};

type ProjectContent = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  category: string;
  role: string;
  team?: string;
  responsibilities: string[];
  features: string[];
  impacts: string[];
};

const projectContent: ProjectContent[] = [
  {
    id: 'urfinance',
    title: 'UrFinance - AI Invoice Processing',
    description:
      'AI-powered invoice processing system that extracts receipt data, analyzes spending patterns, tracks budgets, and provides financial insights through a Telegram bot and command-line workflow.',
    technologies: ['Python', 'Groq LLM', 'Meta Llama', 'Telegram Bot', 'SQLite', 'OCR'],
    githubUrl: 'https://github.com/erlanggsss/UrFinance',
    category: 'AI / Backend',
    role: 'AI and Backend Developer',
    responsibilities: [
      'Built invoice extraction and validation workflows using an LLM.',
      'Developed financial analysis, budget tracking, and reporting features.',
      'Integrated interactive Telegram bot and batch-processing interfaces.',
    ],
    features: [
      'Receipt image processing with AI-powered OCR.',
      'Spending dashboards, budget alerts, and financial chat assistant.',
      'SQLite storage for invoices, users, and spending limits.',
    ],
    impacts: ['Automates manual receipt recording and turns invoices into actionable spending insights.'],
  },
  {
    id: 'etl-pipeline-fashion-web',
    title: 'ETL Pipeline for Fashion Web Scraping Data',
    description:
      'An ETL pipeline that collects fashion web data, transforms it, stores it in PostgreSQL, and supports further analysis through Google Sheets integration.',
    technologies: ['Python', 'Web Scraping', 'PostgreSQL', 'Google Sheets API', 'Pytest'],
    githubUrl: 'https://github.com/erlanggsss/ETL-Pipeline-Fashion-Web',
    category: 'Data Engineering',
    role: 'Data Engineer',
    responsibilities: [
      'Implemented data extraction, transformation, and loading workflows.',
      'Prepared database integration and automated data processing steps.',
      'Added unit tests and coverage checks for the pipeline.',
    ],
    features: [
      'Fashion product data extraction and cleaning.',
      'PostgreSQL persistence for processed data.',
      'Google Sheets output for accessible reporting and analysis.',
    ],
    impacts: ['Creates a repeatable pipeline for turning scraped fashion data into structured analytical data.'],
  },
  {
    id: 'amicorum',
    title: 'P3MBG',
    description:
      'Integrated platform for licensing and monitoring vendors in the Free Nutritious Meals program, with public transparency, operational monitoring, and data-driven oversight.',
    technologies: ['React', 'Firebase', 'Python', 'NLP', 'Machine Learning', 'Blockchain'],
    githubUrl: 'https://github.com/erlanggsss/Amicorum',
    category: 'Web Application',
    role: 'Full-stack Developer',
    team: 'Amicorum',
    responsibilities: [
      'Developed modular interfaces for admin and public dashboards.',
      'Designed data workflows for vendor licensing and monitoring.',
      'Integrated Firebase services and supporting AI/security concepts.',
    ],
    features: [
      'Dual-role dashboards for administrators and the public.',
      'Sentiment analysis and complaint classification concepts.',
      'Vendor document integrity verification and geolocation reporting.',
    ],
    impacts: ['Improves transparency and supports more accountable vendor monitoring for a public nutrition program.'],
  },
  {
    id: 'diabetes-classification',
    title: 'Diabetes Classification with SVM',
    description:
      'Machine learning study comparing parameter-tuning approaches for Support Vector Machine algorithms in diabetes classification.',
    technologies: ['Python', 'Machine Learning', 'SVM', 'Hyperparameter Tuning'],
    githubUrl: 'https://github.com/erlanggsss/diabetes-Classfication',
    category: 'Machine Learning',
    role: 'Machine Learning Developer',
    responsibilities: [
      'Prepared data and trained SVM classification models.',
      'Compared parameter-tuning methods and evaluated model results.',
      'Documented experiments and reproducible research workflows.',
    ],
    features: ['SVM-based diabetes classification.', 'Parameter tuning comparison.', 'Experiment results and evaluation artifacts.'],
    impacts: ['Provides an experimental basis for selecting SVM tuning strategies for medical classification tasks.'],
  },
  {
    id: 'findup-ml',
    title: 'Findup ML',
    description:
      'Machine learning components for resume processing and evaluation, including CV parsing, candidate scoring, and text similarity between resumes and job descriptions.',
    technologies: ['Python', 'Natural Language Processing', 'Text Similarity', 'Machine Learning'],
    githubUrl: 'https://github.com/Timnas-Bangkit/Findup-ML',
    category: 'Machine Learning',
    role: 'Machine Learning Developer',
    responsibilities: [
      'Developed notebook-based experiments for CV text parsing.',
      'Built scoring logic for evaluating resumes against criteria.',
      'Implemented text similarity analysis for recruitment matching.',
    ],
    features: ['CV parser.', 'CV scoring model.', 'Job description and resume text similarity analysis.'],
    impacts: ['Supports faster and more structured resume evaluation for recruitment workflows.'],
  },
  {
    id: 'api-ml',
    title: 'Findup API ML',
    description:
      'Machine learning API service prepared for deployment using Google Cloud Run and cloud functions.',
    technologies: ['Python', 'Machine Learning API', 'Google Cloud Run', 'Cloud Functions'],
    githubUrl: 'https://github.com/Timnas-Bangkit/API-ML',
    category: 'Backend / Cloud',
    role: 'Backend Developer',
    responsibilities: [
      'Prepared an HTTP-based interface for machine learning functionality.',
      'Configured deployment support for Google Cloud services.',
      'Documented dependencies and cloud build configuration.',
    ],
    features: ['Cloud-ready machine learning API.', 'Google Cloud Build configuration.', 'Container/serverless deployment workflow.'],
    impacts: ['Makes machine learning functionality accessible through a deployable API service.'],
  },
  {
    id: 'attrition-prediction-jjm-company',
    title: 'Employee Attrition Prediction — Jaya Jaya Maju',
    description:
      'Data science project that analyzes employee attrition factors and builds a predictive model to help HR identify employees at risk of leaving.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Logistic Regression', 'Random Forest', 'Looker Studio'],
    githubUrl: 'https://github.com/erlanggsss/Attrition-Prediction-JJM-Company',
    category: 'Data Science',
    role: 'Data Scientist',
    responsibilities: [
      'Performed data preparation, exploratory analysis, and preprocessing.',
      'Trained and evaluated Logistic Regression and Random Forest models.',
      'Translated feature importance into HR dashboard insights.',
    ],
    features: ['Attrition prediction model.', 'Feature importance analysis.', 'Looker Studio dashboard for HR monitoring.'],
    impacts: ['Helps HR identify attrition risk patterns and plan targeted retention actions.'],
  },
  {
    id: 'student-prediction-jjm-institute',
    title: 'Student Status Prediction — Jaya Jaya Maju Institute',
    description:
      'Machine learning and analytics project for predicting student status and identifying factors related to dropout risk.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Streamlit', 'Looker Studio'],
    githubUrl: 'https://github.com/erlanggsss/Student-Prediction-JJM-Institute',
    category: 'Data Science',
    role: 'Data Scientist',
    responsibilities: [
      'Analyzed academic, financial, and demographic student data.',
      'Built a Random Forest model for student status prediction.',
      'Developed a Streamlit prototype and Looker Studio dashboard.',
    ],
    features: ['Dropout and graduate status prediction.', 'Interactive Streamlit prediction app.', 'Dashboard for academic and financial risk analysis.'],
    impacts: ['Supports early identification of at-risk students and more proactive academic intervention.'],
  },
];

export const projects: Project[] = projectContent.map((project, index) => ({
  id: project.id,
  number: String(index + 1).padStart(2, '0'),
  title: project.title,
  description: project.description,
  role: project.role,
  year: '',
  type: project.category,
  technologies: project.technologies,
  href: project.githubUrl ?? '#',
  image: projectFallback,
  details: project.description,
  category: project.category,
  gallery: [projectFallback],
  ownership: 'Personal project',
  team: project.team ?? 'Individual project',
  demoUrl: null,
  repositoryUrl: project.githubUrl ?? null,
  responsibilities: project.responsibilities,
  features: project.features,
  impacts: project.impacts,
}));
