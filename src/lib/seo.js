import { useEffect } from 'react';

const SITE_URL = 'https://execra.co.in';
const DEFAULT_IMAGE = `${SITE_URL}/images/execra-icon.svg`;

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo({
  title,
  description,
  keywords,
  path = '/',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  schemas = [],
}) {
  const schemaJson = JSON.stringify(schemas);

  useEffect(() => {
    const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    if (title) document.title = title;
    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }
    if (keywords) upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', DEFAULT_IMAGE);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:image', DEFAULT_IMAGE);
    upsertLink('canonical', url);

    document.head.querySelectorAll('script[data-seo-ld="1"]').forEach((n) => n.remove());
    const parsed = JSON.parse(schemaJson);
    parsed.forEach((schema) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo-ld', '1');
      s.textContent = JSON.stringify(schema);
      document.head.appendChild(s);
    });
  }, [title, description, keywords, path, robots, schemaJson]);
}

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'EXECRA',
  url: SITE_URL,
  logo: `${SITE_URL}/images/execra-icon.svg`,
  image: `${SITE_URL}/images/execra-icon.svg`,
  email: 'info@execra.co.in',
  telephone: '+91-63987-12858',
  description:
    'EXECRA is a software engineering, Cloud & DevOps, AI automation, UX design, and digital marketing agency headquartered in Gurgaon, India.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Gurgaon',
    addressRegion: 'Haryana',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Gurgaon' },
    { '@type': 'Place', name: 'Delhi NCR' },
    { '@type': 'Country', name: 'India' },
    'Worldwide',
  ],
  knowsAbout: [
    'Custom Software Development',
    'Enterprise Web Applications',
    'AI Agents & RAG Pipelines',
    'Cloud & DevOps (AWS, GCP, Kubernetes)',
    'Product & UX Design',
    'Digital Marketing',
    'Social Media Management',
    'Meta Ads & Performance Marketing',
  ],
};

export const HOME_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does an engagement start?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'With a free discovery call. We review your product goals, technical requirements, and timeline, then propose the right architecture and engagement model.',
      },
    },
    {
      '@type': 'Question',
      name: 'What services does Execra cover?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Custom software development, cloud & DevOps (AWS, GCP, Kubernetes), AI agents & RAG pipelines, product UX design, digital marketing & social media management, and on-demand staff augmentation.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much visibility do we get during the build?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Full transparency. We work in focused sprints with regular demos, shared repositories, and automated CI/CD staging previews.',
      },
    },
    {
      '@type': 'Question',
      name: 'What contract models do you offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We offer fixed-price milestones for well-scoped builds, monthly squad retainers for ongoing product development, and time-and-materials for embedded engineering.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do we own the code and infrastructure?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. All repositories, cloud infrastructure configurations, and design systems belong 100% to your organisation.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle security and performance?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Security hardening, input validation, automated testing, and Core Web Vitals optimization are built into every sprint from day one.',
      },
    },
  ],
};

export const PORTFOLIO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'EXECRA Featured Work',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Vastu Sindhu — Corporate Web & UI/UX' },
    { '@type': 'ListItem', position: 2, name: 'BAUX — B2B Product Showcase' },
    { '@type': 'ListItem', position: 3, name: 'RR Pharma — Pharmaceutical B2B Catalog' },
    { '@type': 'ListItem', position: 4, name: 'Shuttrix — Photography & Event Booking Platform' },
    { '@type': 'ListItem', position: 5, name: 'VizWorks — Digital Experience & WebGL Visualization' },
    { '@type': 'ListItem', position: 6, name: 'Nexora Living — Real Estate & Lifestyle Platform' },
    { '@type': 'ListItem', position: 7, name: 'Orvanta Systems — Enterprise Cloud & AI Platform' },
  ],
};

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export const SOFTWARE_AI_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom Software, Cloud & AI Engineering',
  provider: { '@type': 'Organization', name: 'EXECRA', url: SITE_URL },
  areaServed: ['Gurgaon', 'India', 'Worldwide'],
  serviceType: 'Software Development, AI Agents, Cloud & DevOps',
  description:
    'Full-stack web platforms, mobile apps, scalable APIs, AI agents & RAG pipelines, and AWS/GCP Kubernetes DevOps.',
};

export const UX_DESIGN_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Product & UX Design',
  provider: { '@type': 'Organization', name: 'EXECRA', url: SITE_URL },
  areaServed: ['Gurgaon', 'India', 'Worldwide'],
  serviceType: 'UX Research, UI Design, Design Systems',
  description:
    'Research-led user flows, interactive Figma prototypes, visual design, design systems, and usability testing.',
};

export const DIGITAL_MARKETING_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Digital Marketing & Social Media Management',
  provider: { '@type': 'Organization', name: 'EXECRA', url: SITE_URL },
  areaServed: ['Gurgaon', 'Delhi NCR', 'India'],
  serviceType: 'Social Media Marketing, Reels Production, Meta Ads, Influencer Marketing',
  description:
    'End-to-end social media management across Instagram, Facebook, YouTube, X, and LinkedIn including strategy, reels, shoots, Meta ads, and analytics.',
  offers: [
    {
      '@type': 'Offer',
      name: 'Starter Social Media Plan',
      price: '9999',
      priceCurrency: 'INR',
      description: '12 posts and carousels, 2 platforms, weekly stories, Google Business upkeep, monthly report.',
    },
    {
      '@type': 'Offer',
      name: 'Growth Social Media Plan',
      price: '19999',
      priceCurrency: 'INR',
      description: '16 posts and 4 reels, 3 platforms, weekly stories, comment and DM replies, Google Business upkeep, detailed monthly report.',
    },
    {
      '@type': 'Offer',
      name: 'Premium Social Media Plan',
      price: '34999',
      priceCurrency: 'INR',
      description: '24 posts and 8 reels, 4 platforms, daily stories, Meta ads management, influencer coordination, 1 shoot/quarter.',
    },
  ],
};
