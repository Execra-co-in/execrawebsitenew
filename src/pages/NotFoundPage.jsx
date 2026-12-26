import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/services.css';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { useHashLink } from '../lib/useHashLink';
import { useSeo } from '../lib/seo';

export default function NotFoundPage() {
  useSeo({
    title: '404 — Page not found — EXECRA',
    description: 'The requested page could not be found on EXECRA.',
    robots: 'noindex, follow',
    path: '/404',
  });
  const handleHashLink = useHashLink();
  useEffect(() => {
    document.title = '404 — Page not found — EXECRA';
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
            <span className="eyebrow" data-enter="" style={{ '--d': 0 }}>Error 404</span>
            <h1 className="t-mega page-hero__title" id="page-title" data-enter="" style={{ '--d': 1 }}>
              404.<br /><span className="soft">Page not found</span>
            </h1>
          </div>
        </div>
        <div className="shell">
          <div className="page-hero__bar">
            <span className="status status--off">Route not found</span>
            <span>Gurgaon, IN</span>
          </div>
        </div>
      </section>

      <section className="section" data-surface="light" aria-labelledby="notfound-title">
        <div className="shell">
          <article className="card empty" data-reveal="">
            <div className="empty__lead">
              <span className="empty__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16.5h.01" />
                </svg>
              </span>
              <span className="badge status status--off">404 · Not found</span>
              <h2 className="t-display" id="notfound-title">This page doesn't exist</h2>
            </div>
            <div className="empty__aside">
              <p className="t-heading soft">The link may be outdated or mistyped. Head back to the main page or reach out directly.</p>
              <div className="btn-pair">
                <Link className="btn" data-variant="primary" to="/">
                  <span className="btn__copy"><span className="btn__label">Back to home</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Back to home</span></span></span>
                  <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                </Link>
                <a className="btn" data-variant="secondary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
                  <span className="btn__copy"><span className="btn__label">Get in touch</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Get in touch</span></span></span>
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