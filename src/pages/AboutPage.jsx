import { useEffect } from 'react';
import Layout from '../components/Layout';
import '../styles/about.css';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { initAboutPage } from '../lib/aboutPage';
import { initAboutCamera } from '../lib/aboutCamera';
import { useSeo, ORGANIZATION_SCHEMA, breadcrumbSchema } from '../lib/seo';

export default function AboutPage() {
  useSeo({
    title: 'About EXECRA — Top Software, AI & Digital Agency in Gurgaon',
    description:
      'Over 5 years of shipping custom software, cloud DevOps, AI agents, UX design, and digital marketing from Gurgaon, India.',
    keywords:
      'about EXECRA, software engineering studio Gurgaon, digital agency India, Vastu Sindhu, BAUX, RR Pharma',
    path: '/about',
    schemas: [
      ORGANIZATION_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  });
  useEffect(() => {
    document.title = 'About — EXECRA';
    const c1 = initAboutPage();
    const c2 = initPageEffects();
    const c3 = initHeroParticlesPage();
    const c4 = initAboutCamera();

    return () => {
      c4();
      c3();
      c2();
      c1();
    };
  }, []);

  return (
    <Layout>
      <div className="about-main">
        {/* Hero */}
        <section className="ab ab--hero" id="ab-hero" data-chapter="" data-label="Start" data-surface="graphite">
          <div className="grain" aria-hidden="true" />
          <div className="shell ab-hero">
            <div className="ab-hero__copy">
              <h1 className="t-mega ab-hero__title" data-enter="" style={{ '--d': 2 }}>
                <span>EXECRA.</span> <span className="soft">Engineering studio.</span>
              </h1>
              <p className="ab-hero__lead t-title" data-enter="" style={{ '--d': 3 }}>
                Over 5 years of shipping enterprise software, cloud DevOps, AI agents, and product design for ambitious teams.
              </p>
              <p className="ab-hero__hint" data-enter="" style={{ '--d': 4 }}>
                Scroll to explore<span aria-hidden="true" />
              </p>
            </div>
          </div>
        </section>

        {/* 01 — Where we're based */}
        <section className="ab ab--globe section" id="ab-from" data-chapter="" data-label="Gurgaon" data-surface="void">
          <div className="grain" aria-hidden="true" />
          <canvas className="ab__globe" data-globe="home" aria-hidden="true" />
          <div className="shell ab-split">
            <div className="ab-split__copy">
              <span className="eyebrow"><span className="ab__num" data-num="">01</span>Where we're based</span>
              <h2 className="t-display lines" data-reveal="">
                <span><span>Gurgaon.</span></span>
                <span><span className="soft">India &amp; global.</span></span>
              </h2>
              <p className="ab__body" data-copy="home">
                Headquartered in Gurgaon, India—partnering with startups and enterprises worldwide on high-performance software, cloud, and AI systems.
              </p>
              <dl className="ab__facts" data-reveal="">
                <div><dt>Headquarters</dt><dd>Gurgaon, India</dd></div>
                <div><dt>Studio</dt><dd>EXECRA (execra.co.in)</dd></div>
                <div><dt>Track record</dt><dd>5+ years · Vastu Sindhu, BAUX, RR Pharma</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* 02 — Journey */}
        <section className="section" id="timeline" data-chapter="" data-label="Timeline" data-surface="light">
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <span className="eyebrow"><span className="ab__num" data-num="">02</span>Journey</span>
                <h2 className="t-display lines" data-reveal="">
                  <span><span>The road so far.</span></span>
                  <span><span className="soft">5+ years of shipping.</span></span>
                </h2>
              </div>
              <p className="section__aside" data-reveal="">From custom web platforms to cloud-native Kubernetes and production AI agents.</p>
            </div>
            <ol className="road" data-road="" />
          </div>
        </section>

        {/* 03 — Two halves */}
        <section className="ab ab--switch section" id="ab-switch" data-chapter="" data-label="The switch" data-surface="void">
          <div className="grain" aria-hidden="true" />
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <span className="eyebrow"><span className="ab__num" data-num="">03</span>Two halves</span>
                <h2 className="t-display lines" data-reveal="">
                  <span><span>From Systems.</span></span>
                  <span><span className="soft">To Product.</span></span>
                </h2>
              </div>
              <p className="section__aside" data-reveal="">Flip the switch.</p>
            </div>

            <div className="card abs-card" data-reveal="">
              <div className="abs">
                <span className="abs__side abs__side--it is-on" data-side="it">ENG</span>
                <button
                  className="abs__toggle"
                  type="button"
                  role="switch"
                  aria-checked="false"
                  aria-label="Switch between Systems Engineering and Product Design"
                >
                  <span className="abs__track"><span className="abs__knob" /></span>
                </button>
                <span className="abs__side abs__side--cmd" data-side="cmd">UX</span>
              </div>

              <div className="abs__panels">
                <div className="abs__panel is-on" data-side="it" data-panel="it" />
                <div className="abs__panel" data-side="cmd" data-panel="cmd" />
              </div>
            </div>
          </div>
        </section>

        {/* 04 — How we build */}
        <section className="section ab--hobby" id="ab-hobby" data-chapter="" data-label="Off the clock" data-surface="paper">
          <div className="shell">
            <div className="section__head ab__head">
              <div className="section__intro">
                <span className="eyebrow"><span className="ab__num" data-num="">04</span>How we build</span>
                <h2 className="t-display lines" data-reveal="">
                  <span><span>Beyond the spec.</span></span>
                  <span><span className="soft">Engineering craft.</span></span>
                </h2>
              </div>
            </div>
            <div className="hobbies focusPoint_container" data-hobby="" />
          </div>

          <div className="camstage" data-camera-stage="" aria-hidden="true">
            <div className="camstage__canvas" data-camera-canvas="" />
            <div className="camstage__flash" data-camera-flash="" aria-hidden="true" />
            <p className="camstage__status" data-camera-status="" />
            <button className="camstage__close" type="button" data-camera-close="" aria-label="Close">Close</button>
          </div>
        </section>

        {/* 05 — Track record & scale */}
        <section className="section" id="ab-impact" data-chapter="" data-label="Track record" data-surface="void">
          <div className="grain" aria-hidden="true" />
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <span className="eyebrow"><span className="ab__num" data-num="">05</span>Track record</span>
                <h2 className="t-display lines" data-reveal="">
                  <span><span>Built for scale.</span></span>
                  <span><span className="soft">Proven in production.</span></span>
                </h2>
              </div>
              <p className="section__aside" data-reveal="">
                From enterprise software and cloud DevOps to end-to-end social growth — one team accountable for the outcome.
              </p>
            </div>

            <div className="bento">
              <article className="card" data-reveal="" style={{ '--d': 0 }}>
                <span className="card__num">01</span>
                <h3 className="t-display"><span data-ticker="">5+</span> <span className="soft">years</span></h3>
                <p>Engineering custom web platforms, scalable APIs, AI agents, and AWS/GCP Kubernetes infrastructure.</p>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 1 }}>
                <span className="card__num">02</span>
                <h3 className="t-display"><span data-ticker="">60k</span> <span className="soft">followers</span></h3>
                <p>Grown organically from zero alongside 50k+ reel views, 25+ influencer campaigns, and 100+ creatives.</p>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 2 }}>
                <span className="card__num">03</span>
                <h3 className="t-display"><span data-ticker="">9</span> <span className="soft">services</span></h3>
                <p>Full-stack software, Cloud &amp; AI, Product UX, and end-to-end Digital Marketing under one roof.</p>
              </article>

              <article className="card" data-reveal="" style={{ '--d': 3 }}>
                <span className="card__num">04</span>
                <h3 className="t-heading">Trusted by growing brands.<br /><span className="soft">Vastu Sindhu · BAUX · RR Pharma</span></h3>
                <p>Long-term technical and growth partnerships with flexible milestone, retainer, and squad models.</p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
