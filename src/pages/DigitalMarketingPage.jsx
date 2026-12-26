import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/services.css';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { initServices } from '../lib/services';
import { useHashLink } from '../lib/useHashLink';
import { useSeo, DIGITAL_MARKETING_SCHEMA, breadcrumbSchema } from '../lib/seo';

export default function DigitalMarketingPage() {
  useSeo({
    title: 'Top Digital Marketing & Social Media Agency in Gurgaon — EXECRA',
    description:
      'End-to-end social media management, Instagram reels, shoots, Meta ads, influencer marketing, and analytics in Gurgaon & India. Plans starting at ₹9,999/month.',
    keywords:
      'digital marketing agency Gurgaon, social media marketing agency India, Instagram reels agency, Meta ads management Gurgaon, influencer marketing agency, EXECRA',
    path: '/digital-marketing',
    schemas: [
      DIGITAL_MARKETING_SCHEMA,
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Digital Marketing', path: '/digital-marketing' },
      ]),
    ],
  });
  const handleHashLink = useHashLink();
  useEffect(() => {
    document.title = 'Digital Marketing & Social Media — EXECRA';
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
            <span className="eyebrow" data-enter="" style={{ '--d': 0 }}>Service 03 · Service Overview 2026</span>
            <h1 className="t-mega page-hero__title" id="page-title" data-enter="" style={{ '--d': 1 }}>
              Social media,<br /><span className="soft">run end to end.</span>
            </h1>
            <p className="t-title page-hero__sub" data-enter="" style={{ '--d': 2 }}>
              What we do, how we work and what it costs, for brands that want their social media handled properly.
            </p>
            <ul className="pills" data-enter="" style={{ '--d': 3 }} aria-label="What this covers">
              <li className="pill">Strategy &amp; Planning</li>
              <li className="pill">Graphic Design</li>
              <li className="pill">Reels &amp; AI Video</li>
              <li className="pill">Shoots</li>
              <li className="pill">Meta Ads</li>
              <li className="pill">Influencer Marketing</li>
              <li className="pill">Analytics</li>
            </ul>
            <div className="btn-pair" data-enter="" style={{ '--d': 4 }}>
              <a className="btn" data-variant="primary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
                <span className="btn__copy"><span className="btn__label">Book a free audit</span><span className="btn__caption">No commitment · Simple growth plan</span></span>
                <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Book a free audit</span><span className="btn__caption">No commitment · Simple growth plan</span></span></span>
                <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
              </a>
              <a className="btn" data-variant="secondary" href="#dm-pricing" onClick={(e) => handleHashLink(e, '#dm-pricing')}>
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
                <path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2z" />
                <path d="M16 8.5a5 5 0 0 1 0 7" />
                <path d="M19 6a8.5 8.5 0 0 1 0 12" />
              </svg>
            </div>
          </div>
        </div>
        <div className="shell">
          <div className="page-hero__bar">
            <span className="counter"><b>03</b> / 03 services</span>
            <span className="status">9 services · 5 platforms · 8 steps</span>
          </div>
        </div>
      </section>

      <section className="section" data-surface="void" aria-labelledby="overview-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell overview">
          <div className="overview__head">
            <span className="eyebrow">01 · Overview</span>
            <h2 className="t-display lines" id="overview-title" data-reveal="">
              <span><span>From first idea</span></span>
              <span><span className="soft">to monthly report.</span></span>
            </h2>
          </div>
          <div className="overview__body">
            <p className="t-narrative fill-text">
              Social media works when strategy, creative, promotion and community all pull in the same direction. Most brands split these between several people. We keep them under one team, so your pages stay consistent and every decision is based on what the numbers show.
            </p>
            <p className="t-narrative fill-text">
              Our team has run social media for brands in food, perfume and entertainment — growing 60k Instagram followers from zero, 50k+ views on top reels, 25+ influencer collaborations (200K–1M reach), and 100+ campaign creatives.
            </p>
          </div>
        </div>
      </section>

      <section className="section" data-surface="light" aria-labelledby="features-title">
        <div className="shell">
          <div className="section__head section__head--wide">
            <div className="section__intro">
              <span className="eyebrow">02 · 9 services under one roof</span>
              <h2 className="t-display lines" id="features-title" data-reveal="">
                <span><span>Plan, produce,</span></span>
                <span><span className="soft">grow &amp; measure.</span></span>
              </h2>
            </div>
            <p className="section__aside" data-reveal="">
              Across Instagram, Facebook, YouTube, X and LinkedIn — everything handled by one coordinated team.
            </p>
          </div>
          <div className="features">
            <article className="card feature" data-reveal="" style={{ '--d': 0 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="16" rx="2" /><path d="M8 2.5v4M16 2.5v4M3.5 9.5h17" /></svg></span>
                <span className="card__num">01</span>
              </div>
              <h3 className="t-heading">Strategy &amp; Content Planning</h3>
              <p>Brand, competitor and audience research, a monthly content calendar, content pillars, hashtags, festival days and trend tracking.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="7" height="7" rx="1" /><rect x="3.5" y="14" width="7" height="5.5" rx="1" /><rect x="13.5" y="4.5" width="7" height="15" rx="1" /></svg></span>
                <span className="card__num">02</span>
              </div>
              <h3 className="t-heading">Graphic Design</h3>
              <p>Posts, carousels, stories, festival &amp; offer posters, highlight covers, YouTube thumbnails and ad creatives following your brand kit.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="14" height="14" rx="2" /><path d="M17 10l4-2.5v9L17 14z" /></svg></span>
                <span className="card__num">03</span>
              </div>
              <h3 className="t-heading">Video Editing &amp; Reels</h3>
              <p>Reels, Shorts and longer edits built to hold attention from the first second — trending audio, subtitles, motion graphics, 9:16, 1:1 and 16:9 cuts.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 0 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z" /></svg></span>
                <span className="card__num">04</span>
              </div>
              <h3 className="t-heading">Scripting &amp; AI Video</h3>
              <p>Scripts for reels, ads, explainers and product videos, with AI-assisted voiceovers and visuals to move faster at lower cost.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z" /><circle cx="12" cy="13.5" r="3.5" /></svg></span>
                <span className="card__num">05</span>
              </div>
              <h3 className="t-heading">Shoots</h3>
              <p>Product, food, brand and event shoots — concept, shot list, on-ground direction and post-production so a month of content is ready in one day.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M3 19c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5" /><path d="M16 11l5-2v6l-5-2z" /></svg></span>
                <span className="card__num">06</span>
              </div>
              <h3 className="t-heading">Influencer Marketing</h3>
              <p>We find, brief and manage creators who fit your audience and budget (200K–1M+ reach), and track the cost of every result.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 0 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2" /></svg></span>
                <span className="card__num">07</span>
              </div>
              <h3 className="t-heading">Meta Ads</h3>
              <p>Facebook and Instagram campaigns for awareness, leads or sales, with audience targeting and A/B testing of creatives.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 1 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 6.5h15v9h-8l-4 3.5v-3.5h-3z" /></svg></span>
                <span className="card__num">08</span>
              </div>
              <h3 className="t-heading">Community Management</h3>
              <p>Daily posting, replies to comments and DMs, polls and giveaways, and an active watch on your online reputation.</p>
            </article>
            <article className="card feature" data-reveal="" style={{ '--d': 2 }}>
              <div className="feature__top">
                <span className="feature__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19V5M4 19h16" /><path d="M8 15l3.5-4 3 2.5L19 8" /></svg></span>
                <span className="card__num">09</span>
              </div>
              <h3 className="t-heading">Analytics &amp; Reporting</h3>
              <p>Reach, engagement, growth and leads in plain language, with a clear action plan for the month ahead.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" data-surface="void" aria-labelledby="process-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell">
          <div className="section__head">
            <div className="section__intro">
              <span className="eyebrow">03 · Process</span>
              <h2 className="t-display lines" id="process-title" data-reveal="">
                <span><span>How we work.</span></span>
                <span><span className="soft">You approve everything before it goes live.</span></span>
              </h2>
            </div>
          </div>
          <ol className="process process--plain" data-process="">
            <li className="process__rail" aria-hidden="true" />
            <li className="card step" data-reveal="" style={{ '--d': 0 }}>
              <div className="step__top"><span>Step 01 · 02</span><span className="step__dot" /></div>
              <h3 className="t-title">Discovery &amp; Strategy</h3>
              <p>We learn your brand, goals, audience, competitors and budget, then set content pillars, platforms, frequency and campaign ideas.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 1 }}>
              <div className="step__top"><span>Step 03</span><span className="step__dot" /></div>
              <h3 className="t-title">Content Planning</h3>
              <p>A monthly calendar with captions, hashtags, scripts and creative briefs tailored to Instagram, Facebook, YouTube, X and LinkedIn.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 2 }}>
              <div className="step__top"><span>Step 04</span><span className="step__dot" /></div>
              <h3 className="t-title">Production</h3>
              <p>Shoots, graphic design, video editing and AI video creation — built to stop the scroll and match your brand kit.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 3 }}>
              <div className="step__top"><span>Step 05 · 06</span><span className="step__dot" /></div>
              <h3 className="t-title">Approval, Posting &amp; Promotion</h3>
              <p>You approve each piece before we schedule and publish it, then Meta ads and influencer campaigns lift reach and conversions.</p>
            </li>
            <li className="card step" data-reveal="" style={{ '--d': 4 }}>
              <div className="step__top"><span>Step 07 · 08</span><span className="step__dot" /></div>
              <h3 className="t-title">Engagement &amp; Reporting</h3>
              <p>Daily replies, community care, timely trend posts, and monthly results with what we learned and the plan for next month.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="dm-pricing" data-surface="paper" aria-labelledby="dm-pricing-title">
        <div className="shell">
          <div className="section__head">
            <div className="section__intro">
              <span className="eyebrow">05 · Plans &amp; pricing</span>
              <h2 className="t-display lines" id="dm-pricing-title" data-reveal="">
                <span><span>Three monthly plans.</span></span>
                <span><span className="soft">Move up as you grow.</span></span>
              </h2>
            </div>
            <p className="section__aside" data-reveal="">
              All prices are before 18% GST. Ad spend and influencer fees are paid at actuals. Minimum plan of 3 months; two revisions per creative included.
            </p>
          </div>

          <div className="plans">
            <article className="plan plan--small" data-reveal="">
              <div className="plan__tile">
                <div className="grain" aria-hidden="true" />
                <div className="plan__name-row"><h3 className="t-title">Starter</h3></div>
                <div className="plan__price">
                  <span className="plan__from">For small shops &amp; clinics</span>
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
                <a className="btn btn--block" data-variant="grey" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')} data-project-size="dm-starter">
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
                  <span className="plan__from">For growing businesses</span>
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
                  <li>3 platforms</li>
                  <li>Weekly stories</li>
                  <li>Comment and DM replies</li>
                  <li>Google Business upkeep &amp; detailed report</li>
                </ul>
                <a className="btn btn--block" data-variant="primary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')} data-project-size="dm-growth">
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
                  <span className="plan__from">For brands chasing leads</span>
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
                <a className="btn btn--block" data-variant="ink" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')} data-project-size="dm-premium">
                  <span className="btn__copy"><span className="btn__label">Choose Premium</span></span>
                  <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Choose Premium</span></span></span>
                  <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
                </a>
              </div>
            </article>
          </div>

          <div className="plans__note" data-reveal="" style={{ marginTop: 'var(--space-lg)' }}>
            <div>
              <p className="t-heading">Add-ons &amp; terms</p>
              <p className="soft" style={{ marginTop: 'var(--space-3xs)' }}>
                Extra reel ₹1,500 · Extra 4 posts ₹1,200 · Meta ads for Starter/Growth ₹5,000 or 12% of spend · Photo &amp; video shoot quoted by scope · One-time setup ₹3,000 (free on 3 months). Your accounts and content always remain yours.
              </p>
            </div>
            <a className="btn" data-variant="secondary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
              <span className="btn__copy"><span className="btn__label">Book a free audit</span></span>
              <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Book a free audit</span></span></span>
              <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </a>
          </div>
        </div>
      </section>

      <section className="section cta-band" data-surface="accent" aria-labelledby="cta-title">
        <div className="grain" aria-hidden="true" />
        <div className="shell cta-band__inner">
          <h2 className="t-display" id="cta-title" data-reveal="">Let's grow your brand.</h2>
          <div className="btn-pair" data-reveal="" style={{ '--d': 1 }}>
            <a className="btn" data-variant="primary" href="/#contact" onClick={(e) => handleHashLink(e, '#contact')}>
              <span className="btn__copy"><span className="btn__label">Book a free audit</span><span className="btn__caption">No commitment · execra.co.in</span></span>
              <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">Book a free audit</span><span className="btn__caption">No commitment · execra.co.in</span></span></span>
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
            <Link className="more-card" to="/web-development" data-reveal="" style={{ '--d': 1 }}>
              <span className="more-card__text"><span className="more-card__label">Service 02</span><span className="t-narrative">Software &amp; AI</span></span>
              <span className="more-card__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

