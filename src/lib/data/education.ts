import logoUnsika from '$lib/assets/images/logo-unsika.webp';

export type EducationItem = {
  institution: string;
  degree: string;
  period?: string;
  gpa?: string;
  logo: string;
  description?: string[];
};

export const education: EducationItem[] = [
  {
    institution: 'Universitas Singaperbangsa Karawang',
    degree: 'Bachelor of Informatics',
    period: 'Sep 2021 - Jul 2026',
    gpa: 'GPA 3.81 / 4.00',
    description: [
      'Thesis on “Parameter Optimization in The Support Vector Machine (SVM) Algorithm For Diabetes Mellitus Classification”',
      'Related Courses: Data Structures, Databases, Statistics and Probability, Artificial Intelligence, Data Mining, Business Intelligence, Big Data Analysis, Machine Learning, Cloud Computing.',
    ],
    logo: logoUnsika,
  },
];
