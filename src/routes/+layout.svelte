<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import icon from '$lib/assets/images/tangent.webp';
  import profileImage from '$lib/assets/images/image1-1024.webp';

  const siteUrl = 'https://erlanggsss.vercel.app';
  const siteTitle = $derived(page.data.title ?? 'Page not found | Muhammad Erlangga Prasetya');
  const canonical = $derived(page.data.canonical ?? new URL(page.url.pathname, siteUrl).href);
  const siteDescription = $derived(
    page.data.description ??
      'Muhammad Erlangga is a software engineer focused on Data Engineering, Data Analytics, AI/ML, Web Developer and practical digital products.',
  );
  const structuredData = $derived({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'Muhammad Erlangga Prasetya',
        alternateName: 'Erlangga',
        url: siteUrl,
        image: `${siteUrl}${profileImage}`,
        jobTitle: 'Software Engineer',
        description:
          'Portfolio of Muhammad Erlangga Prasetya, software engineer focused on Data Engineering, Data Analytics, AI/ML and Web Developer.',
        sameAs: [
          'https://github.com/erlanggsss',
          'https://linkedin.com/in/muhammaderlanggaprasetya',
        ],
        knowsAbout: [
          'Data Engineer',
          'Artificial Intelligence',
          'Machine Learning',
          'Data Analyst',
          'Web Developer',
        ],
      },
      {
        '@type': 'WebSite',
        name: 'Muhammad Erlangga Prasetya | Software Engineer',
        url: siteUrl,
        description:
          'Portfolio of Muhammad Erlangga Prasetya, software engineer focused on Data Engineering, Data Analytics, AI/ML and Web Developer.',
        author: { '@type': 'Person', name: 'Muhammad Erlangga Prasetya' },
      },
    ],
  });

  let { children } = $props();
</script>

<svelte:head>
  <title>{siteTitle}</title>
  <meta name="description" content={siteDescription} />
  <meta name="author" content="Muhammad Erlangga Prasetya" />
  <meta name="robots" content={page.status === 404 ? 'noindex, follow' : 'index, follow'} />
  <meta name="theme-color" content="#ffffff" />
  <link rel="canonical" href={canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonical} />
  <meta property="og:title" content={siteTitle} />
  <meta property="og:description" content={siteDescription} />
  <meta property="og:image" content={`${siteUrl}${profileImage}`} />
  <meta property="og:image:alt" content="Muhammad Erlangga Prasetya profile portrait" />
  <meta property="og:site_name" content="Muhammad Erlangga Prasetya" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={siteTitle} />
  <meta name="twitter:description" content={siteDescription} />
  <meta name="twitter:image" content={`${siteUrl}${profileImage}`} />
  <meta name="twitter:image:alt" content="Muhammad Erlangga Prasetya profile portrait" />
  {@html `${String.fromCharCode(60)}script type="application/ld+json">${JSON.stringify(
    structuredData,
  ).replace(/</g, '\\u003c')}${String.fromCharCode(60)}/script>`}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
    rel="stylesheet"
  />
  <link rel="icon" href={icon} />
</svelte:head>
{@render children()}
