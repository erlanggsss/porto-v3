export type PortfolioTechStackItem = {
  name: string;
  iconName: string;
  category: 'Language' | 'Framework' | 'Tool' | 'Cloud';
};

export const STACK_CONTENT: PortfolioTechStackItem[] = [
  { name: 'Python', iconName: 'python', category: 'Language' },
  { name: 'FastAPI', iconName: 'fastapi', category: 'Framework' },
  { name: 'React', iconName: 'react', category: 'Framework' },
  { name: 'Next.js', iconName: 'nextjs', category: 'Framework' },
  { name: 'Node.js', iconName: 'node', category: 'Framework' },
  { name: 'MySQL', iconName: 'mysql', category: 'Tool' },
  { name: 'Tailwind CSS', iconName: 'tailwindcss', category: 'Framework' },
  { name: 'PostgreSQL', iconName: 'postgresql', category: 'Tool' },
  { name: 'Git', iconName: 'git', category: 'Tool' },
  { name: 'Docker', iconName: 'docker', category: 'Tool' },
  { name: 'Github Actions', iconName: 'githubactions', category: 'Tool' },
  { name: 'Scikit-learn', iconName: 'scikitlearn', category: 'Framework' },
  { name: 'TensorFlow', iconName: 'tensorflow', category: 'Framework' },
  { name: 'Pandas', iconName: 'pandas', category: 'Tool' },
  { name: 'PowerBI', iconName: 'powerbi', category: 'Tool' },
  { name: 'Looker', iconName: 'looker', category: 'Tool' },
  { name: 'Tableau', iconName: 'tableau', category: 'Tool' },
  { name: 'Supabase', iconName: 'supabase', category: 'Cloud' },
  { name: 'GCP', iconName: 'googlecloud', category: 'Cloud' },
  { name: 'AWS', iconName: 'amazonwebservices', category: 'Cloud' },
  { name: 'Linux', iconName: 'linux', category: 'Cloud' },
];
