export const ABOUT_DATA = {
  copy: {
    intro: {
      body: 'EXECRA is an enterprise software development and digital engineering studio based in Gurgaon, India. Over 5+ years, we have delivered web platforms, AI agents, and cloud-native systems.',
      todo: '',
    },
    'switch-lead': {
      body: 'We bridge two disciplines: product design and deep systems engineering. From UX research in Figma to Kubernetes orchestration and LLM pipelines.',
      todo: '',
    },
    'hobby-lead': {
      body: 'Outside client sprints, our team builds open-source tooling, experiments with AI agents, and explores hardware and photography.',
      todo: '',
    },
    'origin-lead': {
      body: 'Gurgaon, India. Partnering with startups and enterprises globally on custom software, AI, and cloud engineering.',
      todo: '',
    },
  },
  road: [
    { year: '2021', kind: 'Foundation', title: 'Founded Execra Engineering', where: 'Gurgaon, India' },
    { year: '2022', kind: 'Delivery', title: 'Custom Web Platforms & Scalable APIs', where: 'TypeScript · Node.js' },
    { year: '2023', kind: 'Cloud', title: 'AWS, GCP & Kubernetes Orchestration', where: 'DevOps & CI/CD' },
    { year: '2024', kind: 'AI & Data', title: 'Custom AI Agents & RAG Pipelines', where: 'LangChain · OpenAI · Anthropic' },
    { year: '2025', kind: 'Clients', title: 'Enterprise Builds for Vastu Sindhu, BAUX & RR Pharma', where: 'Product & Engineering' },
    { year: '2026', kind: 'Scale', title: 'Dedicated Engineering Squads & IT Setup', where: 'execra.co.in' },
  ],
  projects: [
    { name: 'Visdeurbel Datavis.', img: '/images/visdeurbel.webp', link: '/case-study/visdeurbel' },
    { name: 'AI Academy', img: '/images/ai-academy-salessite.webp', link: '/case-study/ai-academy' },
    { name: 'SRON', img: '/images/sron.webp', link: '/case-study/sron' },
  ],
  switchPanels: {
    it: {
      heading: 'We engineer systems.',
      body: 'Scalable APIs, cloud infrastructure on AWS & GCP, Kubernetes orchestration, and security hardening built for enterprise load.',
      todo: 'TypeScript, Python, Go, Java, AWS, GCP',
    },
    cmd: {
      heading: 'We craft products.',
      body: 'Research-led UX, interactive design systems, and AI-native interfaces that people actually enjoy using.',
      todo: 'React, Next.js, Figma, LangChain, Three.js',
    },
  },
  goals: [
    {
      title: 'Goal 1: GSAP Animations',
      body: 'GSAP Animations are a powerful way to create engaging web experiences. I want to learn how to use them effectively in my projects.',
    },
    {
      title: 'Goal 2: 3D Modelling',
      body: '3D Modelling is an exciting field that allows for the creation of immersive experiences. I want to learn how to create and manipulate 3D models for use in web applications.',
    },
    {
      title: 'Goal 3: Accessibility Best Practices',
      body: 'Accessibility is crucial for creating inclusive web experiences. I want to learn how to implement best practices in my projects.',
    },
  ],
  hobbies: [
    {
      art: 'sport',
      title: 'Performance',
      body: 'We benchmark every build for Core Web Vitals, sub-second API latency, and resilient uptime under load.',
    },
    {
      art: 'photo',
      title: 'Visual Craft',
      body: 'Every interface is crafted with sharp typography, motion systems, and intentional visual hierarchy.',
    },
    {
      art: 'web',
      title: 'AI & R&D',
      body: 'We prototype custom AI agents, RAG pipelines, and interactive 3D web experiences in our internal lab.',
    },
  ],
  photos: ['/images/visdeurbel.webp', '/images/day-to-day.webp', '/images/sron.webp'],
};

if (typeof window !== 'undefined') {
  window.ABOUT = ABOUT_DATA;
}

