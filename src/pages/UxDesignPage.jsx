import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/services.css';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { initServices } from '../lib/services';
import { useHashLink } from '../lib/useHashLink';
import { useSeo, UX_DESIGN_SCHEMA, breadcrumbSchema } from '../lib/seo';

export default function UxDesignPage() {
  useSeo({
    title: 'Product & UX Design Agency in Gurgaon — EXECRA',
    description:
      'Research-led UX design, wireframing, Figma prototyping, visual design systems, and usability testing by EXECRA in Gurgaon, India.',
    keywords:
      'UX design agency Gurgaon, UI UX design studio India, product design agency, Figma design systems, usability testing, EXECRA',
    path: '/ux-design',
    schemas: [
      UX_DESIGN_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'UX Design', path: '/ux-design' },
      ]),
    ],
  });
  const handleHashLink = useHashLink();
  useEffect(() => {
    document.title = 'Product & UX Design — EXECRA';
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
            <span className="eyebrow" data-enter="" style={{ '--d': 0 }}>Service 01</span>
            <h1 className="t-mega page-hero__title" id="page-title" data-enter="" style={{ '--d': 1 }}>UX Design</h1>
            <p className="t-title page-hero__sub" data-enter="" style={{ '--d': 2 }}>
              Interfaces built on research, so people can use them without being told how.
            </p>
            <ul className="pills" data-enter="" style={{ '--d': 3 }} aria-label="What this covers">
              <li className="pill">User Research</li>
              <li className="pill">Wireframing</li>
              <li className="pill">Prototyping</li>
              <li className="pill">Visual Design</li>
              <li className="pill">Design Systems</li>
              <li className="pill">Usability Testing</li>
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
                <rect x="3.5" y="4.5" width="7" height="7" rx="1" />
                <rect x="3.5" y="14" width="7" height="5.5" rx="1" />
                <rect x="13.5" y="4.5" width="7" height="15" rx="1" />
              </svg>
            </div>
          </div>
        </div>
        <div className="shell">
          <div className="page-hero__bar">
            <span className="counter"><b>01</b> / 02 services</span>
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
              <span><span>Design that puts</span></span>
              <span><span className="soft">people first.</span></span>
            </h2>
          </div>
          <div className="overview__body">
            <p className="t-narrative fill-text">We design interfaces around real research instead of guesswork. Every flow, screen and interaction follows how people actually behave.</p>
            <p className="t-narrative fill-text">From the first wireframe to engineering handoff, your team stays in the loop, so nothing in the final product comes as a surprise.</p>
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
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg></span>
                <span className="card__num">01</span>
              </div>
              <h3 className="t-heading">User Research</h3>
              <p>Interviews, surveys and competitor analysis to understand your users and their goals.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l4-1 10.5-10.5-3-3L5 16l-1 4z" /><path d="M14 6l3 3" /></svg></span>
                <span className="card__num">02</span>
              </div>
              <h3 className="t-heading">Wireframing</h3>
              <p>Low-fidelity flows that map the entire journey before a pixel is polished.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></svg></span>
                <span className="card__num">03</span>
              </div>
              <h3 className="t-heading">Prototyping</h3>
              <p>Interactive prototypes you can click through and validate with real users.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 0 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="7" height="7" rx="1" /><rect x="3.5" y="14" width="7" height="5.5" rx="1" /><rect x="13.5" y="4.5" width="7" height="15" rx="1" /></svg></span>
                <span className="card__num">04</span>
              </div>
              <h3 className="t-heading">Visual Design</h3>
              <p>Polished, on-brand interfaces with a clear, confident visual hierarchy.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1" /><rect x="13.5" y="3.5" width="7" height="7" rx="1" /><rect x="3.5" y="13.5" width="7" height="7" rx="1" /><rect x="13.5" y="13.5" width="7" height="7" rx="1" /></svg></span>
                <span className="card__num">05</span>
              </div>
              <h3 className="t-heading">Design Systems</h3>
              <p>Reusable components and guidelines so your product scales consistently.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a1 1 0 0 0 .9 1.5h12.2A1 1 0 0 0 19 18l-5-9V3" /></svg></span>
                <span className="card__num">06</span>
              </div>
              <h3 className="t-heading">Usability Testing</h3>
              <p>Structured testing sessions that surface friction long before launch.</p>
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
              <h3 className="t-title">Discover</h3>
              <p>We dig into your users, goals and constraints through research and workshops.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 1 }}>
              <div className="step__top"><span>Step 02</span><span className="step__dot" /></div>
              <h3 className="t-title">Define</h3>
              <p>We shape the findings into clear user flows, priorities and success metrics.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 2 }}>
              <div className="step__top"><span>Step 03</span><span className="step__dot" /></div>
              <h3 className="t-title">Design</h3>
              <p>We build wireframes and high-fidelity screens, iterating on your feedback as we go.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 3 }}>
              <div className="step__top"><span>Step 04</span><span className="step__dot" /></div>
              <h3 className="t-title">Test</h3>
              <p>We put the design in front of real users and fix whatever trips them up.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 4 }}>
              <div className="step__top"><span>Step 05</span><span className="step__dot" /></div>
              <h3 className="t-title">Handoff</h3>
              <p>We hand over a documented, developer-ready design system and all the assets.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section cta-band" data-surface="accent" aria-labelledby="cta-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell cta-band__inner">
          <h2 className="t-display" id="cta-title" data-reveal="">Ready to start your UX Design project?</h2>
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
            <Link className="more-card" to="/web-development" data-reveal="">
              <span className="more-card__text"><span className="more-card__label">Service 02</span><span className="t-narrative">Software &amp; AI</span></span>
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

