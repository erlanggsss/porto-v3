import logoArcade from '$lib/assets/images/logo-arcade.webp';
import logoBangkit from '$lib/assets/images/logo-bangkit.webp';
import logoHimtika from '$lib/assets/images/logo-himtika.webp';
import logoObor from '$lib/assets/images/logo-obor.webp';
import logoOrbit from '$lib/assets/images/logo-orbit-future-academy.webp';
import logoPerumnas from '$lib/assets/images/logo-perumnas.webp';

export type ExperienceItem = {
  company: string;
  role: string;
  type?: string;
  period?: string;
  description?: string[];
  tags?: string[];
  logo?: string;
};

export const experiences: ExperienceItem[] = [
  {
    company: 'Orbit Future Academy',
    role: 'AWS re/Start Trainee',
    type: 'Remote',
    logo: logoOrbit,
    period: 'Mar 2026 - Jun 2026',
    description: [
      'Completed AWS re/Start cloud training through Orbit Future Academy, covering AWS infrastructure, Linux, networking, databases, and security.',
      'Developed foundational cloud engineering skills through hands-on labs in AWS, Python, and Linux.',
    ],
    tags: ['AWS', 'Cloud Computing', 'Linux', 'Networking', 'Python', 'Databases'],
  },
  {
    company: 'Google Cloud Arcade Fasilitator',
    role: 'Fasilitator',
    type: 'Remote',
    logo: logoArcade,
    period: 'Jul 2025 - Sep 2025',
    description: [
      'Guided 35 participants through hands-on Google Cloud Platform (GCP) labs and cloud computing exercises.',
      'Provided technical support, troubleshooting, and guidance on cloud concepts and best practices.',
      'Collaborated with technical teams to facilitate cloud learning sessions and improve participant engagement. ',
    ],
    tags: ['Leadership', 'GCP', 'Cloud Computing', 'Node.js', 'Linux', 'Docker'],
  },
  {
    company: 'Perumnas',
    role: 'Administration Staff',
    type: 'Bogor, Indonesia',
    logo: logoPerumnas,
    period: 'Mar 2025 - Jun 2025',
    description: [
      'Managed and maintained administrative data using Microsoft Excel.',
      'Organized, archived, and maintained administrative documents and records.',
      'Prepared data reports and summaries while supporting the Marketing team with administrative tasks.',
    ],
    tags: ['Excel', 'Database', 'Marketing', 'Administration'],
  },
  {
    company: 'Bangkit Academy',
    role: 'Machine Learning Cohort',
    type: 'Remote',
    logo: logoBangkit,
    period: 'Sep 2024 - Dec 2025',
    description: [
      'Completed the intensive Machine Learning learning path in Bangkit Academy 2024, a Google-led program developed with Indonesia’s Ministry of Education, Culture, Research, and Technology.',
      'Led a team of 7 to develop "FindUp", an talent-matching platform, managing the end-to-end ML pipeline.',
      'Built a BERT-based CV scoring model and a DistilBERT + K-Means pipeline for candidate skill mapping',
    ],
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'TensorFlow', 'Image Classification'],
  },
  {
    company: 'Bangkit Academy',
    role: 'Cloud Computing Cohort',
    type: 'Remote',
    logo: logoBangkit,
    period: 'Sep 2023 - Jan 2024',
    description: [
      'Completed the intensive Machine Learning learning path in Bangkit Academy 2024, a Google-led program developed with Indonesia’s Ministry of Education, Culture, Research, and Technology.',
      'Graduated with distinction, ranking among the top 10% of the cohort.',
      'Led the Cloud Computing team in developing scalable APIs and integrating GCP services for a parenting and psychology consultation application.',
    ],
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'TensorFlow', 'Image Classification'],
  },
  {
    company: 'OBOR UNSIKA',
    role: 'Public Relation',
    type: 'Karawang, Indonesia',
    period: 'Feb 2023 - Jun 2023',
    logo: logoObor,
    description: [
      'Managed organizational social media accounts to increase online presence and audience engagement.',
      'Designed digital content and promotional materials, including member profiles, event posters, and official merchandise mockups.',
      'Built and maintained external relationships with other organizations to support collaboration and partnerships.',
    ],
    tags: ['Public Speaking', 'Copywriting', 'Sosial Media Specialist', 'Graphic Design'],
  },
  {
    company: 'Himpunan Mahasiswa Teknik Informatika UNSIKA',
    role: 'Public Relation',
    type: 'Karawang, Indonesia',
    period: 'Feb 2023 - Jun 2023',
    logo: logoHimtika,
    description: [
      'Conducted comparative studies with public relations teams from other universities to exchange insights and best practices.',
      'Negotiated with companies to establish media partnerships and support organizational activities.',
    ],
    tags: ['Public Speaking', 'Copywriting'],
  },
];
