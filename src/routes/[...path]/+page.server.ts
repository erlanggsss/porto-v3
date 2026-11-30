
import { error } from '@sveltejs/kit';
import { products } from '$lib/data/products';

import { projects } from '$lib/data/projects';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const path = params.path ?? '';
  const sections = {
    '': {
      menu: 'Home',
      title: 'Muhammad Erlangga Prasetya | Software Engineer',
      description:
        'Muhammad Erlangga Prasetya is a software engineer focused on backend systems, AI/ML, DevOps, MLOps, and practical digital products.',
    },
    projects: {
      menu: 'Projects',
      title: 'Projects | Muhammad Erlangga Prasetya',
      description:
        'Explore backend engineering, AI, machine learning, and MLOps projects by Muhammad Erlangga Prasetya, with implementation details and source code.',
    },
    product: {
      menu: 'Product',
      title: 'Products | Muhammad Erlangga Prasetya',
      description:
        'Explore cekrek.studio, Nantee digital invitations, and Natta POS: practical products for celebrations and everyday business.',
    },
    certificates: {
      menu: 'Certificates',
      title: 'Certificates | Muhammad Erlangga Prasetya',
      description:
        'Professional certificates and credentials earned by Muhammad Erlangga Prasetya in software engineering, cloud computing, and machine learning.',
    },
  } as const;
  if (Object.hasOwn(sections, path)) {
    return {
      ...sections[path as keyof typeof sections],
      project: null,
      product: null,
      achievement: null,
      publication: null,
      canonical: `https://erlanggsss.vercel.app/${path}`,
    };
  }

  const product = products.find((item) => path === `product/${item.id}`);
  if (product)
    return {
      menu: 'Product' as const,
      title: `${product.title} | Muhammad Erlangga Prasetya`,
      description: product.description,
      project: null,
      product,
      achievement: null,
      publication: null,
      canonical: `https://erlanggsss.vercel.app/${path}`,
    };
  const project = projects.find((item) => path === `projects/${item.id}`);
  if (!project) error(404, 'Page not found');
  return {
    menu: 'Projects' as const,
    title: `${project.title} | Muhammad Erlangga Prasetya`,
    description: project.description,
    project,
    product: null,
    achievement: null,
    publication: null,
    canonical: `https://erlanggsss.vercel.app/${path}`,
  };
};
