
import { products } from '$lib/data/products';

import { projects } from '$lib/data/projects';

export function GET() {
  const paths = [
    '',
    'projects',
    'product',
    'certificates',

    ...products.map((product) => `product/${product.id}`),

    ...projects.map((project) => `projects/${project.id}`),
  ];
  const urls = paths.map((path) => `<url><loc>https://erlanggsss.vercel.app/${path}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
}
