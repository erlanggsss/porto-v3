export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  description?: string;
  credentialUrl?: string;
  image?: string;
  /** Local path ('/certificates/x.pdf') or https URL; Drive share links are auto-converted */
  pdf?: string;
  thumbnail?: string;
  skills: string[];
};

export const certificates: Certificate[] = [
  {
    id: 'meta-hackathon-top-50',
    title: 'Hacktiv8 x META Hackaton Llama',
    issuer: 'Hacktiv8 & Meta',
    issueDate: '31 Oct 2025',
    pdf: '/certificates/meta-hackathon.pdf',
    thumbnail: '/certificates/previews/meta-llama.jpg',
    skills: ['Llama', 'Generative AI', 'Hackathon', 'Project Development'],
  },
  {
    id: 'bangkit-2023',
    title: 'Cloud Computing Cohort',
    issuer: 'Bangkit Academy',
    pdf: '/certificates/[Bangkit 2023 Batch 2] Certificate (1).pdf',
    thumbnail: '/certificates/previews/bangkit-ml.jpeg',
    skills: ['Machine Learning', 'Artificial Intelligence', 'DeepLearning', 'NLP'],
  },
  {
    id: 'bangkit-2024',
    title: 'Machine Learning Cohort',
    issuer: 'Bangkit Academy',
    pdf: '/certificates/[Bangkit 2024 Batch 2] Certificate.pdf',
    thumbnail: '/certificates/previews/bangkit-cc.jpeg',
    skills: ['Cloud Computing', 'Google Cloud'],
  },
  {
    id: 'computer-networking',
    title: 'Computer Networking',
    issuer: 'Google',
    pdf: '/certificates/Computer Networking.pdf',
    thumbnail: '/certificates/previews/computer-network.jpg',
    skills: ['Computer Networking'],
  },
  {
    id: 'machine-learning-data-science',
    title: 'Mathematics for Machine Learning & Data Science',
    issuer: 'DeepLearning.AI',
    pdf: '/certificates/ML & Data Science.pdf',
    thumbnail: '/certificates/previews/ml-ds.jpg',
    skills: ['Machine Learning', 'Data Science'],
  },
  {
    id: 'machine-learning-data-deployment',
    title: 'Tensorflow Data & Deployment',
    issuer: 'DeepLearning.AI',
    pdf: '/certificates/ML_ Data & Deployment.pdf',
    thumbnail: '/certificates/previews/tensor-deploy.jpg',
    skills: ['Machine Learning', 'Data Science', 'Model Deployment'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI, Stanford Online',
    pdf: '/certificates/Machine Learning.pdf',
    thumbnail: '/certificates/previews/ml.jpg',
    skills: ['Machine Learning', 'NLP', 'Computer Vision'],
  },
  {
    id: 'system-administration',
    title: 'System Administration',
    issuer: 'Google',
    pdf: '/certificates/System Administration.pdf',
    thumbnail: '/certificates/previews/3-sysadmin.jpg',
    skills: ['Linux', 'System Administration'],
  },
  {
    id: 'tensorflow',
    title: 'TensorFlow Developer Professional Certificate',
    issuer: 'DeepLearning.AI',
    pdf: '/certificates/Tensorflow.pdf',
    thumbnail: '/certificates/previews/tensor.jpg',
    skills: ['Machine Learning', 'TensorFlow', 'Python'],
  },
  {
    id: 'deep-learning-fundamentals',
    title: 'Deep Learning Fundamentals',
    issuer: 'Dicoding',
    pdf: '/certificates/dl-fundamental.pdf',
    thumbnail: '/certificates/previews/dl-fundamental.jpg',
    skills: ['Deep Learning', 'Machine Learning', 'TensorFlow'],
  },
  {
    id: 'google-cloud',
    title: 'Google Cloud Engineer',
    issuer: 'Dicoding',
    pdf: '/certificates/google-cloud.pdf',
    thumbnail: '/certificates/previews/google-cloud.jpg',
    skills: ['Google Cloud', 'Cloud Computing'],
  },
];

export function getCertificateById(id: string): Certificate | undefined {
  return certificates.find((cert) => cert.id === id);
}

// Google Drive blocks /view links in iframes; /preview is the embeddable variant.
export function toEmbedUrl(url: string): string {
  return url.replace(/^(https:\/\/drive\.google\.com\/file\/d\/[^/]+)\/view.*$/, '$1/preview');
}
