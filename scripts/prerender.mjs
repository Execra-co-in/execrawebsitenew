import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import fs from 'node:fs';
import path from 'node:path';

if (typeof globalThis.window === 'undefined') {
  globalThis.window = {
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    location: { pathname: '/', search: '', hash: '' },
    addEventListener() {},
    removeEventListener() {},
  };
}
if (typeof globalThis.document === 'undefined') {
  globalThis.document = {
    documentElement: { setAttribute() {}, getAttribute() {}, classList: { add() {} } },
    head: { querySelector: () => null, querySelectorAll: () => [], appendChild() {} },
    querySelector: () => null,
    querySelectorAll: () => [],
  };
}

async function runPrerender() {
  const [
    { default: HomePage },
    { default: AboutPage },
    { default: UxDesignPage },
    { default: WebDevelopmentPage },
    { default: DigitalMarketingPage },
    { default: CareerPage },
    {
      ORGANIZATION_SCHEMA,
      HOME_FAQ_SCHEMA,
      PORTFOLIO_SCHEMA,
      SOFTWARE_AI_SCHEMA,
      UX_DESIGN_SCHEMA,
      DIGITAL_MARKETING_SCHEMA,
      breadcrumbSchema,
    },
  ] = await Promise.all([
    import('../src/pages/HomePage.jsx'),
    import('../src/pages/AboutPage.jsx'),
    import('../src/pages/UxDesignPage.jsx'),
    import('../src/pages/WebDevelopmentPage.jsx'),
    import('../src/pages/DigitalMarketingPage.jsx'),
    import('../src/pages/CareerPage.jsx'),
    import('../src/lib/seo.js'),
  ]);

const SITE_URL = 'https://execra.co.in';

const ROUTES = [
  {
    route: '/',
    outFile: 'index.html',
    component: HomePage,
    title: 'EXECRA — Top Software, AI & Digital Marketing Agency in Gurgaon, India',
    description:
      'EXECRA (execra.co.in) is a top software development, Cloud & DevOps, AI automation, UX design, and digital marketing agency in Gurgaon, India.',
    keywords:
      'top software development agency Gurgaon, custom software development India, AI agents RAG agency, cloud DevOps agency, digital marketing agency Gurgaon, social media agency India, UX design studio, EXECRA',
    schemas: [ORGANIZATION_SCHEMA, HOME_FAQ_SCHEMA, PORTFOLIO_SCHEMA],
  },
  {
    route: '/web-development',
    outFile: 'web-development/index.html',
    component: WebDevelopmentPage,
    title: 'Custom Software, Cloud & AI Engineering Agency — EXECRA',
    description:
      'Enterprise web platforms, mobile apps, scalable APIs, AI agents & RAG pipelines, AWS/GCP Kubernetes DevOps, and dedicated engineering squads.',
    keywords:
      'custom software development company Gurgaon, AI agent development India, RAG pipeline engineering, Cloud DevOps agency AWS GCP Kubernetes, React Node.js agency, EXECRA',
    schemas: [
      SOFTWARE_AI_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Software & AI', path: '/web-development' },
      ]),
    ],
  },
  {
    route: '/digital-marketing',
    outFile: 'digital-marketing/index.html',
    component: DigitalMarketingPage,
    title: 'Top Digital Marketing & Social Media Agency in Gurgaon — EXECRA',
    description:
      'End-to-end social media management, Instagram reels, shoots, Meta ads, influencer marketing, and analytics in Gurgaon & India. Plans starting at ₹9,999/month.',
    keywords:
      'digital marketing agency Gurgaon, social media marketing agency India, Instagram reels agency, Meta ads management Gurgaon, influencer marketing agency, EXECRA',
    schemas: [
      DIGITAL_MARKETING_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Digital Marketing', path: '/digital-marketing' },
      ]),
    ],
  },
  {
    route: '/ux-design',
    outFile: 'ux-design/index.html',
    component: UxDesignPage,
    title: 'Product & UX Design Agency in Gurgaon — EXECRA',
    description:
      'Research-led UX design, wireframing, Figma prototyping, visual design systems, and usability testing by EXECRA in Gurgaon, India.',
    keywords:
      'UX design agency Gurgaon, UI UX design studio India, product design agency, Figma design systems, usability testing, EXECRA',
    schemas: [
      UX_DESIGN_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'UX Design', path: '/ux-design' },
      ]),
    ],
  },
  {
    route: '/about',
    outFile: 'about/index.html',
    component: AboutPage,
    title: 'About EXECRA — Top Software, AI & Digital Agency in Gurgaon',
    description:
      'Over 5 years of shipping custom software, cloud DevOps, AI agents, UX design, and digital marketing from Gurgaon, India.',
    keywords:
      'about EXECRA, software engineering studio Gurgaon, digital agency India, Vastu Sindhu, BAUX, RR Pharma',
    schemas: [
      ORGANIZATION_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  },
  {
    route: '/career',
    outFile: 'career/index.html',
    component: CareerPage,
    title: 'Careers at EXECRA — Software, AI & Design Studio',
    description:
      'Explore engineering, product design, and digital marketing opportunities at EXECRA in Gurgaon, India.',
    keywords: 'careers at EXECRA, software engineering jobs Gurgaon, UX design jobs India',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Careers', path: '/career' },
      ]),
    ],
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

  const distDir = path.resolve('dist');
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

  for (const item of ROUTES) {
    const Page = item.component;
    const appHtml = renderToString(
      React.createElement(
        StaticRouter,
        { location: item.route },
        React.createElement(Page)
      )
    );

    const url = item.route === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.route}`;
    const ldScripts = item.schemas
      .map((s) => `<script type="application/ld+json" data-seo-ld="1">${JSON.stringify(s)}</script>`)
      .join('\n    ');

    const html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(item.title)}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeHtml(item.description)}" />\n    <meta name="keywords" content="${escapeHtml(item.keywords)}" />`
      )
      .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(item.title)}" />`)
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeHtml(item.description)}" />`
      )
      .replace('</head>', `    ${ldScripts}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const targetPath = path.join(distDir, item.outFile);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, html, 'utf8');
    console.log('Pre-rendered:', item.outFile);
  }
}

runPrerender();
