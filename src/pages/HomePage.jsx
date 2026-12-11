import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ContactForm from '../components/ContactForm';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { initProcessDial } from '../lib/processDial';
import { initWorkOrbit } from '../lib/workOrbit';

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'EXECRA — Enterprise Software, Cloud & AI Engineering Studio';
    const c1 = initPageEffects();
    const c2 = initHeroParticlesPage();
    const c3 = initProcessDial();
    const c4 = initWorkOrbit({ onNavigate: (href) => navigate(href.startsWith('/') ? href : '/' + href) });

    return () => {
      c4();
      c3();
      c2();
      c1();
    };
  }, [navigate]);

  const word = ['E', 'X', 'E', 'C', 'R', 'A'];

  return (
    <>
      <Layout isHome>
        {/* Hero */}
        <section className="hero" id="top" data-surface="light">
          <canvas className="hero__particles" data-align="right" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />

          <div className="shell grid-page hero__grid">
            <p className="hero__meta" data-enter="" style={{ '--d': 0 }}>
              <span className="status">Available for new projects</span>
              <span>Gurgaon, IN</span>
              <span><time data-local-time="">18:05</time> IST</span>
            </p>

            <h1 className="hero__title t-title" data-enter="" style={{ '--d': 1 }}>
              Engineering that ships.
              <span className="sheen">An enterprise software, AI &amp; digital marketing studio that designs, builds and grows your brand.</span>
            </h1>

            <div className="hero__offer">
              <div className="btn-pair" data-enter="" style={{ '--d': 2 }}>
                <a className="btn" data-variant="primary" href="#contact">
                  <span className="btn__copy">
                    <span className="btn__label">Start a project</span>
                    <span className="btn__caption">Free intro call · No obligation</span>
                  </span>
                  <span className="btn__reveal" aria-hidden="true">
                    <span className="btn__copy">
                      <span className="btn__label">Start a project</span>
                      <span className="btn__caption">Free intro call · No obligation</span>
                    </span>
                  </span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </a>
                <a className="btn" data-variant="secondary" href="#work">
                  <span className="btn__copy"><span className="btn__label">See the work</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">See the work</span></span></span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="shell wordmark">
            <hr />
            <div className="wordmark__inner" aria-hidden="true">
              <div className="wordmark__word" data-turn="out">
                {word.map((ch, i) => (
                  <span key={i} style={{ '--i': i }}>{ch}</span>
                ))}
              </div>
              <div className="wordmark__word" data-turn="in">
                {word.map((ch, i) => (
                  <span key={i} style={{ '--i': i }}>{ch}</span>
                ))}
              </div>
            </div>
            <hr />
          </div>
        </section>

        {/* Approach */}
        <section className="section" id="approach" data-surface="void" data-seam="" aria-labelledby="approach-title">
          <div className="grain" aria-hidden="true" />
          <div className="shell">
            <h2 className="sr-only" id="approach-title">Approach</h2>
            <p className="statement" data-sweep="" style={{ marginBottom: 'var(--space-2xl)' }}>
              Every system matters. We design in Figma, engineer full-stack software &amp; AI, run end-to-end digital marketing, and harden security along the way.{' '}
              <span className="accent">One dedicated partner from architecture to growth,</span> so nothing gets lost in translation.
            </p>
            <div className="bento">
              <article className="card bento__lead" data-reveal="">
                <div className="avatars" role="img" aria-label="EXECRA Engineering Studio">
                  <span className="avatar avatar--logo"><img src="/images/execra-icon.svg" alt="" width="128" height="128" loading="lazy" /></span>
                </div>
                <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                  <h3 className="t-narrative balance">5+ years.<br /><span className="soft">Architecture to production.</span></h3>
                  <p>EXECRA is an enterprise software and AI engineering studio in Gurgaon, India. We partner with ambitious teams from first architecture sketch to cloud-scale launch.</p>
                </div>
                <div className="bento__foot">
                  <Link className="btn btn--compact" data-variant="secondary" to="/about">
                    <span className="btn__copy"><span className="btn__label">More about Execra</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">More about Execra</span></span></span>
                    <span className="btn__arrow" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 1 }}>
                <span className="card__num">01</span>
                <h3 className="t-heading">Custom software &amp; AI.<br /><span className="soft">Engineered for scale.</span></h3>
                <p>Web platforms, mobile apps, scalable APIs, and custom AI agents &amp; RAG pipelines built with TypeScript, Python, Go, and Node.js.</p>
                <svg className="card__art" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="18" y="4" width="12" height="10" rx="2" />
                  <rect x="4" y="34" width="12" height="10" rx="2" />
                  <rect x="32" y="34" width="12" height="10" rx="2" />
                  <path d="M24 14v8M10 34v-6h28v6M24 22v6" />
                </svg>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 2 }}>
                <span className="card__num">02</span>
                <h3 className="t-heading">Cloud &amp; DevOps.<br /><span className="soft">Hardened from day one.</span></h3>
                <p>AWS, GCP, and Kubernetes orchestration with automated CI/CD pipelines, security hardening, and zero-downtime deployments.</p>
                <svg className="card__art" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M24 4l16 6v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" />
                  <path d="M17 24l5 5 9-10" />
                </svg>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 3 }}>
                <span className="card__num">03</span>
                <h3 className="t-heading">Product design.<br /><span className="soft">Research to design systems.</span></h3>
                <p>UX research, interactive prototypes, and component systems crafted so enterprise tools feel effortless on every screen.</p>
                <svg className="card__art" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="4" y="8" width="30" height="22" rx="3" />
                  <rect x="30" y="18" width="14" height="24" rx="3" />
                  <path d="M12 38h14M19 30v8" />
                </svg>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 4 }}>
                <span className="card__num">04</span>
                <h3 className="t-heading">Digital marketing.<br /><span className="soft">Social media, run end to end.</span></h3>
                <p>Strategy, reels, shoots, Meta ads, influencer marketing, and monthly analytics across 5 platforms — all under one team.</p>
                <svg className="card__art" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="8" y="4" width="32" height="40" rx="3" />
                  <path d="M15 14h18M15 21h18M15 28h10" />
                  <circle cx="32" cy="35" r="4" />
                </svg>
              </article>

              <article className="card bento__full" data-reveal="">
                <div className="section__head" style={{ margin: 0 }}>
                  <h3 className="t-heading">The stack.<br /><span className="soft">Picked for production, not the trend.</span></h3>
                </div>
                <div className="marquee" aria-label="Tools and technologies Execra uses">
                  <ul className="marquee__track">
                    <li className="chip">TypeScript</li><li className="chip">React</li><li className="chip">Next.js</li><li className="chip">Node.js</li><li className="chip">Python</li><li className="chip">Go</li><li className="chip">Java</li><li className="chip">LangChain</li><li className="chip">OpenAI</li><li className="chip">AWS</li><li className="chip">GCP</li><li className="chip">Kubernetes</li><li className="chip">Figma</li><li className="chip">Three.js</li><li className="chip">Meta Business Suite</li><li className="chip">Google Analytics</li><li className="chip">Premiere Pro</li><li className="chip">After Effects</li>
                  </ul>
                  <ul className="marquee__track" aria-hidden="true">
                    <li className="chip">TypeScript</li><li className="chip">React</li><li className="chip">Next.js</li><li className="chip">Node.js</li><li className="chip">Python</li><li className="chip">Go</li><li className="chip">Java</li><li className="chip">LangChain</li><li className="chip">OpenAI</li><li className="chip">AWS</li><li className="chip">GCP</li><li className="chip">Kubernetes</li><li className="chip">Figma</li><li className="chip">Three.js</li><li className="chip">Meta Business Suite</li><li className="chip">Google Analytics</li><li className="chip">Premiere Pro</li><li className="chip">After Effects</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="pdial" id="process" data-surface="void" data-pdial="" aria-labelledby="process-title">
          <span id="services" aria-hidden="true" />
          <div className="pdial__stage">
            <div className="grain" aria-hidden="true" />
            <div className="shell pdial__top">
              <span className="eyebrow">How it works</span>
              <h2 className="pdial__heading" id="process-title">From first call to production.</h2>
              <span className="counter pdial__counter"><b data-pdial-index="">01</b> / 05</span>
            </div>

            <div className="pdial__dial" aria-hidden="true">
              <div className="pdial__ring" />
              <div className="pdial__wheel">
                <span className="pdial__num" style={{ '--i': 0 }}><span><i />01</span></span>
                <span className="pdial__num" style={{ '--i': 1 }}><span><i />02</span></span>
                <span className="pdial__num" style={{ '--i': 2 }}><span><i />03</span></span>
                <span className="pdial__num" style={{ '--i': 3 }}><span><i />04</span></span>
                <span className="pdial__num" style={{ '--i': 4 }}><span><i />05</span></span>
              </div>
            </div>

            <canvas className="pdial__particles" aria-hidden="true" />

            <ol className="pdial__steps">
              <li className="pdial__step" data-icon="M4.5 5.5h15v10h-8l-4 3.5v-3.5h-3z">
                <span className="pdial__label">Step 01</span>
                <h3 className="t-display">Discovery call</h3>
                <p>A focused intro call on your product goals, technical constraints, timeline, and the right engagement model.</p>
                <ul className="pills"><li className="pill">Free call</li><li className="pill">Goals</li><li className="pill">Strategy</li></ul>
              </li>
              <li className="pdial__step" data-icon="M5 3.5H19V20.5H5Z M8.5 10l1.4 1.4L13 8.5 M8 15h8 M8 17.5h5">
                <span className="pdial__label">Step 02</span>
                <h3 className="t-display">Architecture &amp; scope</h3>
                <p>We map the system architecture, milestones, and squad plan—with clear fixed-price or retainer terms before work begins.</p>
                <ul className="pills"><li className="pill">Architecture</li><li className="pill">Milestones</li><li className="pill">Fixed scope</li></ul>
              </li>
              <li className="pdial__step" data-icon="M3.5 4.5H10.5V11.5H3.5Z M3.5 14H10.5V19.5H3.5Z M13.5 4.5H20.5V19.5H13.5Z">
                <span className="pdial__label">Step 03</span>
                <h3 className="t-display">Product design</h3>
                <p>UX research, user flows, and scalable design systems in Figma—validated with your team before engineering starts.</p>
                <ul className="pills"><li className="pill">UX Research</li><li className="pill">Design Systems</li><li className="pill">Figma</li></ul>
                <Link className="link-arrow" to="/ux-design">More on UX design <span aria-hidden="true">→</span></Link>
              </li>
              <li className="pdial__step" data-icon="M9 8l-4 4 4 4M15 8l4 4-4 4">
                <span className="pdial__label">Step 04</span>
                <h3 className="t-display">Engineering &amp; AI</h3>
                <p>Full-stack platforms, AI agents, RAG pipelines, and cloud DevOps built in focused sprints with automated CI/CD and security hardening.</p>
                <ul className="pills"><li className="pill">Full-stack</li><li className="pill">AI &amp; RAG</li><li className="pill">Cloud DevOps</li></ul>
                <Link className="link-arrow" to="/web-development">More on engineering <span aria-hidden="true">→</span></Link>
              </li>
              <li className="pdial__step" data-icon="M12 2.5c3.2 2.6 4.8 6 4.8 10.2l-2.3 3.8h-5l-2.3-3.8C7.2 8.5 8.8 5.1 12 2.5Z M10.5 9.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0 M9.5 16.5L7 20 M14.5 16.5L17 20 M12 18v3.5">
                <span className="pdial__label">Step 05</span>
                <h3 className="t-display">Launch &amp; scale</h3>
                <p>Production rollout on AWS/GCP/Kubernetes, full documentation, and ongoing squad support as your product grows.</p>
                <ul className="pills"><li className="pill">Production</li><li className="pill">CI/CD</li><li className="pill">Long-term partner</li></ul>
              </li>
            </ol>
          </div>
        </section>

        {/* Work */}
        <section className="work-orbit" id="work" data-surface="light" data-orbit="" data-seam="" aria-labelledby="work-title">
          <span id="showcase" aria-hidden="true" />
          <div className="work-orbit__stage" tabIndex={-1}>
            <div className="grain" aria-hidden="true" />
            <div className="shell work-orbit__top">
              <span className="eyebrow">Selected work</span>
              <span className="counter work-orbit__counter"><b data-orbit-index="">01</b> / <span data-orbit-total="">08</span></span>
            </div>
            <h2 className="work-orbit__title t-mega lines" id="work-title" data-reveal="">
              <span><span>Built with rigor.</span></span>
              <span><span className="soft"><span className="gradient-text">Engineered to scale.</span></span></span>
            </h2>
            <canvas className="work-orbit__canvas" aria-hidden="true" />
            <span className="work-orbit__cursor" aria-hidden="true"><span>View</span></span>
            <div className="shell work-orbit__caption">
              <p className="work-orbit__now" aria-live="polite">
                <span className="work__title" data-orbit-title="">Scholtes Klusbedrijf</span>
                <span className="work__tag" data-orbit-tag="">Client website · 2026</span>
              </p>
              <div className="work-orbit__nav">
                <button className="work-orbit__arrow" type="button" data-orbit-step="-1" aria-label="Previous project">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 8H3M7 4L3 8l4 4" />
                  </svg>
                </button>
                <button className="work-orbit__arrow" type="button" data-orbit-step="1" aria-label="Next project">
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
                <Link className="btn btn--compact" data-variant="primary" to="/case-study/scholtes-klusbedrijf" data-orbit-link="">
                  <span className="btn__copy"><span className="btn__label">View case study</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">View case study</span></span></span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="shell work-orbit__list">
            <p className="section__aside" style={{ marginBottom: 'var(--space-lg)' }}>
              Enterprise platforms, AI workflows, corporate web systems, and interactive builds. Every engagement is built for long-term reliability.
            </p>
            <ul className="work-grid">
              <li data-reveal="">
                <Link className="work" to="/case-study/scholtes-klusbedrijf">
                  <span className="work__media">
                    <img data-parallax="" src="/images/scholtes-klusbedrijf.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">Scholtes Klusbedrijf</span><span className="work__tag">Client website · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="" style={{ '--d': 1 }}>
                <Link className="work" to="/case-study/mercurius-os">
                  <span className="work__media">
                    <img data-parallax="" src="/images/mercurius-os.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">Mercurius OS</span><span className="work__tag">Client website · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="">
                <Link className="work" to="/case-study/day-to-day">
                  <span className="work__media">
                    <img data-parallax="" src="/images/day-to-day.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">day-to-day</span><span className="work__tag">Sales site · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="" style={{ '--d': 1 }}>
                <Link className="work" to="/case-study/visdeurbel">
                  <span className="work__media">
                    <img data-parallax="" src="/images/visdeurbel.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">Visdeurbel Datavis.</span><span className="work__tag">Data visualisation · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="">
                <Link className="work" to="/case-study/ai-academy">
                  <span className="work__media">
                    <img data-parallax="" src="/images/ai-academy-salessite.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">AI Academy</span><span className="work__tag">Sales site · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="" style={{ '--d': 1 }}>
                <Link className="work" to="/case-study/sron">
                  <span className="work__media">
                    <img data-parallax="" src="/images/sron.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">SRON</span><span className="work__tag">Hackathon · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="">
                <Link className="work" to="/case-study/agentic-office">
                  <span className="work__media">
                    <img data-parallax="" src="/images/agentic-office.webp" alt="" width="1920" height="1200" loading="lazy" decoding="async" />
                    <span className="work__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </span>
                  <span className="work__meta"><span className="work__title">Agentic Office</span><span className="work__tag">Source-available · 2026</span></span>
                </Link>
              </li>
              <li data-reveal="" style={{ '--d': 1 }}>
                <a className="work work--slot" href="#contact">
                  <span className="work__media">
                    <span className="work__plus" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                    </span>
                    <span className="t-heading">Your project.<br /><span className="soft">Could be next.</span></span>
                  </span>
                  <span className="work__meta"><span className="work__title">Start a project</span><span className="work__tag">Free intro call</span></span>
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section className="section" id="pricing" data-surface="paper" aria-labelledby="pricing-title">
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <span className="eyebrow">Engagement models</span>
                <h2 className="t-display lines" id="pricing-title" data-reveal="">
                  <span><span>Choose.</span></span>
                  <span><span className="soft">Your model.</span></span>
                </h2>
              </div>
              <p className="section__aside" data-reveal="">Flexible engagement models tailored to your product stage—fixed-price milestones, dedicated monthly squads, or embedded engineering.</p>
            </div>

            <div className="plans">
              <article className="plan plan--small" data-reveal="">
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row"><h3 className="t-title">Fixed-price milestone</h3></div>
                  <div className="plan__price">
                    <span className="plan__from">Model</span>
                    <span className="plan__amount">
                      <span className="num" data-ticker="">01</span>
                      <span className="plan__unit">/scoped</span>
                    </span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">For well-scoped web platforms, MVPs, or product redesigns with clear deliverables and fixed timelines.</p>
                  <ul className="checklist">
                    <li>UX research &amp; Figma design system</li>
                    <li>Full-stack web or mobile build</li>
                    <li>Security hardening &amp; QA</li>
                    <li>Milestone-based delivery</li>
                    <li>Launch, handover &amp; documentation</li>
                  </ul>
                  <a className="btn btn--block" data-variant="grey" href="#contact" data-project-size="small">
                    <span className="btn__copy"><span className="btn__label">Scope a milestone</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Scope a milestone</span></span></span>
                    <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </a>
                </div>
              </article>

              <article className="plan plan--large" data-reveal="" style={{ '--d': 1 }}>
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row"><h3 className="t-title">Monthly squad retainer</h3><span className="plan__badge">End-to-end delivery</span></div>
                  <div className="plan__price">
                    <span className="plan__from">Model</span>
                    <span className="plan__amount">
                      <span className="num" data-ticker="">02</span>
                      <span className="plan__unit">/retainer</span>
                    </span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">Ongoing product development with a dedicated cross-functional squad. Everything in milestone delivery, plus:</p>
                  <ul className="checklist">
                    <li>AI agents, LLMs &amp; RAG pipelines</li>
                    <li>AWS / GCP &amp; Kubernetes DevOps</li>
                    <li>Continuous CI/CD &amp; feature sprints</li>
                    <li>Long-term architecture ownership</li>
                  </ul>
                  <a className="btn btn--block" data-variant="primary" href="#contact" data-project-size="larger">
                    <span className="btn__copy"><span className="btn__label">Start a squad retainer</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Start a squad retainer</span></span></span>
                    <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </a>
                </div>
              </article>

              <article className="plan plan--custom" data-reveal="" style={{ '--d': 2 }}>
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row"><h3 className="t-title">Staff augmentation</h3></div>
                  <div className="plan__price">
                    <span className="plan__from">Time &amp; materials</span>
                    <span className="plan__amount plan__amount--text">On request</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">On-demand senior engineers embedded directly into your team, plus startup infrastructure and IT setup.</p>
                  <ul className="checklist">
                    <li>Free discovery call</li>
                    <li>Embedded senior engineers</li>
                    <li>Startup IT &amp; cloud setup</li>
                    <li>Flexible weekly or monthly cadence</li>
                    <li>Zero long-term lock-in</li>
                  </ul>
                  <a className="btn btn--block" data-variant="ink" href="#contact" data-project-size="unknown">
                    <span className="btn__copy"><span className="btn__label">Request a proposal</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Request a proposal</span></span></span>
                    <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </a>
                </div>
              </article>
            </div>

            <div className="plans__note" data-reveal="">
              <p className="t-heading">Not sure which model fits?<br /><span className="soft">Let’s map out the architecture together.</span></p>
              <a className="btn" data-variant="secondary" href="#contact" data-project-size="unknown">
                <span className="btn__copy"><span className="btn__label">Book a free discovery call</span></span>
                <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Book a free discovery call</span></span></span>
                <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
              </a>
            </div>

            <hr style={{ margin: 'var(--space-2xl) 0' }} />

            <div className="section__head" id="digital-marketing-pricing">
              <div className="section__intro">
                <span className="eyebrow">Digital marketing &amp; social media</span>
                <h3 className="t-display lines" data-reveal="">
                  <span><span>Monthly plans.</span></span>
                  <span><span className="soft">Grow your brand.</span></span>
                </h3>
              </div>
              <p className="section__aside" data-reveal="">
                9 services under one roof across 5 platforms. All prices are before 18% GST; ad spend and influencer fees are paid at actuals.
              </p>
            </div>

            <div className="plans">
              <article className="plan plan--small" data-reveal="">
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row"><h3 className="t-title">Starter</h3></div>
                  <div className="plan__price">
                    <span className="plan__from">Small shops &amp; clinics</span>
                    <span className="plan__amount">
                      <span className="num" data-ticker="">₹9,999</span>
                      <span className="plan__unit">/month</span>
                    </span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">Consistent brand presence across your core channels, with monthly reporting.</p>
                  <ul className="checklist">
                    <li>12 posts and carousels</li>
                    <li>2 platforms</li>
                    <li>Weekly stories</li>
                    <li>Google Business upkeep</li>
                    <li>Monthly report</li>
                  </ul>
                  <a className="btn btn--block" data-variant="grey" href="#contact" data-project-size="dm-starter">
                    <span className="btn__copy"><span className="btn__label">Choose Starter</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Choose Starter</span></span></span>
                    <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </a>
                </div>
              </article>

              <article className="plan plan--large" data-reveal="" style={{ '--d': 1 }}>
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row"><h3 className="t-title">Growth</h3><span className="plan__badge">Most popular</span></div>
                  <div className="plan__price">
                    <span className="plan__from">Growing businesses</span>
                    <span className="plan__amount">
                      <span className="num" data-ticker="">₹19,999</span>
                      <span className="plan__unit">/month</span>
                    </span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">Reels, active community management and multi-platform growth built for momentum.</p>
                  <ul className="checklist">
                    <li>16 posts and 4 reels</li>
                    <li>3 platforms &amp; weekly stories</li>
                    <li>Comment and DM replies</li>
                    <li>Google Business upkeep &amp; detailed report</li>
                  </ul>
                  <a className="btn btn--block" data-variant="primary" href="#contact" data-project-size="dm-growth">
                    <span className="btn__copy"><span className="btn__label">Choose Growth</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Choose Growth</span></span></span>
                    <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </a>
                </div>
              </article>

              <article className="plan plan--custom" data-reveal="" style={{ '--d': 2 }}>
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row"><h3 className="t-title">Premium</h3></div>
                  <div className="plan__price">
                    <span className="plan__from">Brands chasing leads</span>
                    <span className="plan__amount">
                      <span className="num" data-ticker="">₹34,999</span>
                      <span className="plan__unit">/month</span>
                    </span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">Full-funnel social growth with Meta ads, influencer coordination and quarterly shoots.</p>
                  <ul className="checklist">
                    <li>24 posts and 8 reels</li>
                    <li>4 platforms, daily stories</li>
                    <li>Meta ads management</li>
                    <li>Influencer coordination</li>
                    <li>1 shoot/quarter &amp; monthly strategy call</li>
                  </ul>
                  <a className="btn btn--block" data-variant="ink" href="#contact" data-project-size="dm-premium">
                    <span className="btn__copy"><span className="btn__label">Choose Premium</span></span>
                    <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Choose Premium</span></span></span>
                    <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                  </a>
                </div>
              </article>
            </div>

            <div className="plans__note" data-reveal="">
              <p className="t-heading">Add-ons &amp; full scope.<br /><span className="soft">Extra reel ₹1,500 · Extra 4 posts ₹1,200 · Meta ads ₹5,000 or 12% of spend · 3-month minimum.</span></p>
              <Link className="btn" data-variant="secondary" to="/digital-marketing">
                <span className="btn__copy"><span className="btn__label">Explore digital marketing</span></span>
                <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Explore digital marketing</span></span></span>
                <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq" data-surface="paper" aria-labelledby="faq-title" style={{ paddingTop: 'var(--space-lg)' }}>
          <div className="shell">
            <hr style={{ marginBottom: 'var(--space-2xl)' }} />
            <div className="faq">
              <div className="faq__head">
                <span className="eyebrow">FAQ</span>
                <h2 className="t-display lines" id="faq-title" data-reveal="">
                  <span><span>Your questions.</span></span>
                  <span><span className="soft">My answers.</span></span>
                </h2>
                <p className="section__aside">Not in the list? Reach out at info@execra.co.in or use the form below.</p>
              </div>

              <div className="faq__list">
                <div className="faq__group">
                  <h3 className="faq__group-title">How we work</h3>
                  <details className="qa" name="faq">
                    <summary>How does an engagement start?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">With a <strong>free discovery call</strong>. We review your product goals, technical requirements, and timeline, then propose the right architecture and engagement model.</p>
                  </details>
                  <details className="qa" name="faq">
                    <summary>What services does Execra cover?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">Custom software development, cloud &amp; DevOps (AWS, GCP, Kubernetes), AI agents &amp; RAG pipelines, product UX design, and on-demand staff augmentation.</p>
                  </details>
                  <details className="qa" name="faq">
                    <summary>How much visibility do we get during the build?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">Full transparency. We work in focused sprints with regular demos, shared repositories, and automated CI/CD staging previews.</p>
                  </details>
                </div>

                <div className="faq__group">
                  <h3 className="faq__group-title">Engagement &amp; pricing</h3>
                  <details className="qa" name="faq">
                    <summary>What contract models do you offer?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">We offer <strong>fixed-price milestones</strong> for well-scoped builds, <strong>monthly squad retainers</strong> for ongoing product development, and <strong>time-and-materials</strong> for embedded engineering.</p>
                  </details>
                  <details className="qa" name="faq">
                    <summary>Can we scale the team up or down?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">Yes. Our retainer and staff augmentation models are designed to flex as your roadmap and priorities evolve.</p>
                  </details>
                </div>

                <div className="faq__group">
                  <h3 className="faq__group-title">Delivery &amp; support</h3>
                  <details className="qa" name="faq">
                    <summary>Do we own the code and infrastructure?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">Yes. All repositories, cloud infrastructure configurations, and design systems belong <strong>100% to your organisation</strong>.</p>
                  </details>
                  <details className="qa" name="faq">
                    <summary>What happens after launch?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">We provide complete documentation, team handover, and ongoing DevOps, monitoring, and feature support as long-term technical partners.</p>
                  </details>
                  <details className="qa" name="faq">
                    <summary>How do you handle security and performance?<span className="qa__icon" aria-hidden="true" /></summary>
                    <p className="qa__answer">Security hardening, input validation, automated testing, and Core Web Vitals optimization are built into every sprint from day one.</p>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section" id="contact" data-surface="light" aria-labelledby="contact-title">
          <div className="shell contact">
            <div className="contact__head">
              <span className="eyebrow">Contact</span>
              <h2 className="t-display lines" id="contact-title" data-reveal="">
                <span><span>Have a project in mind?</span></span>
                <span><span className="soft">Let’s build it.</span></span>
              </h2>
              <p className="section__aside">Got a new product, an AI workflow, or need engineering capacity? Send it over and we’ll reply the same day.</p>
              <div className="avatars" role="img" aria-label="EXECRA">
                <span className="avatar avatar--logo"><img src="/images/execra-icon.svg" alt="" width="128" height="128" loading="lazy" /></span>
              </div>
              <ul className="contact__facts">
                <li className="status">Available for new projects</li>
                <li>info@execra.co.in · +91 63987 12858</li>
                <li>Gurgaon, India</li>
              </ul>
            </div>

            <div className="contact__form" data-reveal="">
              <ContactForm />
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}

