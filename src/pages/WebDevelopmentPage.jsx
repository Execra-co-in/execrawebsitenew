import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/services.css';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { initServices } from '../lib/services';
import { useHashLink } from '../lib/useHashLink';
import { useSeo, SOFTWARE_AI_SCHEMA, breadcrumbSchema } from '../lib/seo';

export default function WebDevelopmentPage() {
  useSeo({
    title: 'Custom Software, Cloud & AI Engineering Agency — EXECRA',
    description:
      'Enterprise web platforms, mobile apps, scalable APIs, AI agents & RAG pipelines, AWS/GCP Kubernetes DevOps, and dedicated engineering squads.',
    keywords:
      'custom software development company Gurgaon, AI agent development India, RAG pipeline engineering, Cloud DevOps agency AWS GCP Kubernetes, React Node.js agency, EXECRA',
    path: '/web-development',
    schemas: [
      SOFTWARE_AI_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Software & AI', path: '/web-development' },
      ]),
    ],
  });
  const handleHashLink = useHashLink();
  useEffect(() => {
    document.title = 'Software, Cloud & AI Engineering — EXECRA';
    const c1 = initPageEffects();
    const c2 = initHeroParticlesPage();
    const c3 = initServices();
    return () => {
      c3();
      c2();
      c1();
    };
  }, []);

  return (
    <Layout>
      <section className="page-hero" data-surface="light" aria-labelledby="page-title">
        <canvas className="hero__particles" data-align="right" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <div className="shell grid-page page-hero__grid">
          <div className="page-hero__text">
            <span className="eyebrow" data-enter="" style={{ '--d': 0 }}>Service 02</span>
            <h1 className="t-mega page-hero__title" id="page-title" data-enter="" style={{ '--d': 1 }}>Software &amp; AI</h1>
            <p className="t-title page-hero__sub" data-enter="" style={{ '--d': 2 }}>
              Custom platforms, AI agents, and cloud-native DevOps built to scale with your business.
            </p>
            <ul className="pills" data-enter="" style={{ '--d': 3 }} aria-label="What this covers">
              <li className="pill">Full-stack</li>
              <li className="pill">AI &amp; RAG</li>
              <li className="pill">Cloud DevOps</li>
              <li className="pill">Kubernetes</li>
              <li className="pill">Scalable APIs</li>
              <li className="pill">Staff Augmentation</li>
            </ul>
            <div className="btn-pair" data-enter="" style={{ '--d': 4 }}>
              <a className="btn" data-variant="primary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
                <span className="btn__copy"><span className="btn__label">Start a project</span><span className="btn__caption">Free intro call · No obligation</span></span>
                <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Start a project</span><span className="btn__caption">Free intro call · No obligation</span></span></span>
                <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
              </a>
              <a className="btn" data-variant="secondary" href="/#pricing" onClick={(e) => handleHashLink(e, '#pricing')}>
                <span className="btn__copy"><span className="btn__label">See pricing</span></span>
                <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">See pricing</span></span></span>
                <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
              </a>
            </div>
          </div>
          <div className="page-hero__art" data-enter="" style={{ '--d': 3 }} aria-hidden="true">
            <div className="icon-tile">
              <div className="grain" />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
              </svg>
            </div>
          </div>
        </div>
        <div className="shell">
          <div className="page-hero__bar">
            <span className="counter"><b>02</b> / 02 services</span>
            <span className="status">Available for new projects</span>
          </div>
        </div>
      </section>

      <section className="section" data-surface="void" aria-labelledby="overview-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell overview">
          <div className="overview__head">
            <span className="eyebrow">Overview</span>
            <h2 className="t-display lines" id="overview-title" data-reveal="">
              <span><span>Built to be fast,</span></span>
              <span><span className="soft">and built to last.</span></span>
            </h2>
          </div>
          <div className="overview__body">
            <p className="t-narrative fill-text">We turn architecture and designs into production software with clean TypeScript, Python, Go, and Node.js. Security and performance are built in from day one.</p>
            <p className="t-narrative fill-text">From custom AI agents and RAG pipelines to AWS/GCP Kubernetes infrastructure, every system is engineered to scale without a rewrite.</p>
          </div>
        </div>
      </section>

      <section className="section" data-surface="light" aria-labelledby="features-title">
        <div className="shell">
          <div className="section__head section__head--wide">
            <div className="section__intro">
              <span className="eyebrow">What's included</span>
              <h2 className="t-display lines" id="features-title" data-reveal="">
                <span><span>Everything</span></span>
                <span><span className="soft">the engagement covers</span></span>
              </h2>
            </div>
          </div>
          <div className="features">
            <article className="card feature" data-reveal="" style={{ '--d': 0 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="7" height="7" rx="1" /><rect x="3.5" y="14" width="7" height="5.5" rx="1" /><rect x="13.5" y="4.5" width="7" height="15" rx="1" /></svg></span>
                <span className="card__num">01</span>
              </div>
              <h3 className="t-heading">Frontend Engineering</h3>
              <p>Pixel-accurate, responsive interfaces built with modern frameworks.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="7" rx="1.5" /><rect x="3.5" y="13" width="17" height="7" rx="1.5" /><path d="M7 7.5h.01M7 16.5h.01" /></svg></span>
                <span className="card__num">02</span>
              </div>
              <h3 className="t-heading">Backend &amp; APIs</h3>
              <p>Robust services and APIs that power your product behind the scenes.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 18a8 8 0 1 1 16 0" /><path d="M12 18l4-4" /></svg></span>
                <span className="card__num">03</span>
              </div>
              <h3 className="t-heading">Performance</h3>
              <p>Optimised loading, Core Web Vitals and buttery-smooth interactions.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 0 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="1.5" /><path d="M8 8h8M8 12h8M8 16h5" /></svg></span>
                <span className="card__num">04</span>
              </div>
              <h3 className="t-heading">CMS Integration</h3>
              <p>Headless or traditional CMS so your team can update content with ease.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h2l1.6 9.5h9.4l1.5-6.5H7" /><circle cx="9" cy="19" r="1.1" /><circle cx="17" cy="19" r="1.1" /></svg></span>
                <span className="card__num">05</span>
              </div>
              <h3 className="t-heading">E-commerce</h3>
              <p>Secure, conversion-focused storefronts and checkout flows.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3l-5.2 5.2 2.5 2.5 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.5-2.5 2.6-2.6z" /></svg></span>
                <span className="card__num">06</span>
              </div>
              <h3 className="t-heading">Maintenance</h3>
              <p>Ongoing updates, monitoring and support long after launch.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" data-surface="void" aria-labelledby="process-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell">
          <div className="section__head">
            <div className="section__intro">
              <span className="eyebrow">Process</span>
              <h2 className="t-display lines" id="process-title" data-reveal=""><span><span>How we work</span></span></h2>
            </div>
          </div>
          <ol className="process process--plain" data-process="">
            <li className="process__rail" aria-hidden="true" />
            <li className="card step" data-reveal="" style={{ '--d': 0 }}>
              <div className="step__top"><span>Step 01</span><span className="step__dot" /></div>
              <h3 className="t-title">Plan</h3>
              <p>We define scope, the tech stack and architecture together with your team.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 1 }}>
              <div className="step__top"><span>Step 02</span><span className="step__dot" /></div>
              <h3 className="t-title">Architect</h3>
              <p>We set up a scalable foundation, cloud infrastructure, data models and CI/CD.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 2 }}>
              <div className="step__top"><span>Step 03</span><span className="step__dot" /></div>
              <h3 className="t-title">Build</h3>
              <p>We develop in focused sprints, with working software shipped at the end of each one.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 3 }}>
              <div className="step__top"><span>Step 04</span><span className="step__dot" /></div>
              <h3 className="t-title">Optimise</h3>
              <p>We tune performance, security hardening, accessibility and observability across the board.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 4 }}>
              <div className="step__top"><span>Step 05</span><span className="step__dot" /></div>
              <h3 className="t-title">Launch</h3>
              <p>We deploy to production, monitor uptime, and support your team long-term.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section cta-band" data-surface="accent" aria-labelledby="cta-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell cta-band__inner">
          <h2 className="t-display" id="cta-title" data-reveal="">Ready to start your Web Development project?</h2>
          <div className="btn-pair" data-reveal="" style={{ '--d': 1 }}>
            <a className="btn" data-variant="primary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
              <span className="btn__copy"><span className="btn__label">Get in touch</span><span className="btn__caption">Same-day reply</span></span>
              <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Get in touch</span><span className="btn__caption">Same-day reply</span></span></span>
              <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </a>
            <a className="btn" data-variant="secondary" href="/#work" onClick={(e) => handleHashLink(e, '#work')}>
              <span className="btn__copy"><span className="btn__label">See the work</span></span>
              <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">See the work</span></span></span>
              <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" data-surface="paper" aria-labelledby="more-title" style={{ paddingBottom: 0 }}>
        <div className="shell">
          <div className="section__head">
            <div className="section__intro">
              <span className="eyebrow">More services</span>
              <h2 className="t-display lines" id="more-title" data-reveal="">
                <span><span>Explore what</span></span>
                <span><span className="soft">else we do</span></span>
              </h2>
            </div>
          </div>
          <div className="more-grid">
            <Link className="more-card" to="/ux-design" data-reveal="">
              <span className="more-card__text"><span className="more-card__label">Service 01</span><span className="t-narrative">UX Design</span></span>
              <span className="more-card__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </Link>
            <Link className="more-card" to="/digital-marketing" data-reveal="" style={{ '--d': 1 }}>
              <span className="more-card__text"><span className="more-card__label">Service 03</span><span className="t-narrative">Digital Marketing</span></span>
              <span className="more-card__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

