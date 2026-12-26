import { useEffect } from 'react';
import Layout from '../components/Layout';
import '../styles/services.css';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { useHashLink } from '../lib/useHashLink';
import { useSeo, breadcrumbSchema } from '../lib/seo';

export default function CareerPage() {
  useSeo({
    title: 'Careers at EXECRA — Software, AI & Design Studio',
    description:
      'Explore engineering, product design, and digital marketing opportunities at EXECRA in Gurgaon, India.',
    path: '/career',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Careers', path: '/career' },
      ]),
    ],
  });
  const handleHashLink = useHashLink();
  useEffect(() => {
    document.title = 'Careers -- EXECRA';
    const c1 = initPageEffects();
    const c2 = initHeroParticlesPage();
    return () => {
      c2();
      c1();
    };
  }, []);

  return (
    <Layout>
      <section className="page-hero page-hero--short" data-surface="light" aria-labelledby="page-title">
        <canvas className="hero__particles" data-align="right" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <div className="shell grid-page page-hero__grid">
          <div className="page-hero__text">
            <span className="eyebrow" data-enter="" style={{ '--d': 0 }}>Open positions</span>
            <h1 className="t-mega page-hero__title" id="page-title" data-enter="" style={{ '--d': 1 }}>
              Careers.<br /><span className="soft">Nothing open right now</span>
            </h1>
          </div>
        </div>
        <div className="shell">
          <div className="page-hero__bar">
            <span className="status status--off">Not actively hiring</span>
            <span>Gurgaon, IN</span>
          </div>
        </div>
      </section>

      <section className="section" data-surface="light" aria-labelledby="positions-title">
        <div className="shell">
          <article className="card empty" data-reveal="">
            <div className="empty__lead">
              <span className="empty__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
                  <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
                  <path d="M3.5 12.5h17" />
                </svg>
              </span>
              <span className="badge status status--off">Not actively hiring</span>
              <h2 className="t-display" id="positions-title">No open roles at the moment</h2>
            </div>
            <div className="empty__aside">
              <p className="t-heading soft">We don't have a specific open role listed right now, though we're always glad to meet strong engineers.</p>
              <div className="btn-pair">
                <a className="btn" data-variant="primary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
                  <span className="btn__copy"><span className="btn__label">Get in touch</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Get in touch</span></span></span>
                  <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                </a>
                <a className="btn" data-variant="secondary" href="/#work" onClick={(e) => handleHashLink(e, '#work')}>
                  <span className="btn__copy"><span className="btn__label">See the work</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">See the work</span></span></span>
                  <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
}