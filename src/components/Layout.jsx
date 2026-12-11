import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Layout({ children, isHome = false }) {
  const menuRef = useRef(null);
  const highlightRef = useRef(null);
  const linksRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const openMenu = () => {
    const dlg = menuRef.current;
    if (dlg && dlg.showModal) {
      dlg.showModal();
      setMenuOpen(true);
      if (window.miscLenis) window.miscLenis.stop();
    }
  };

  const closeMenu = () => {
    const dlg = menuRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
  };

  useEffect(() => {
    const dlg = menuRef.current;
    if (!dlg) return;
    const onClose = () => {
      setMenuOpen(false);
      if (window.miscLenis) window.miscLenis.start();
    };
    const onClick = (e) => {
      if (e.target === dlg || e.target.closest('[data-menu-close]') || e.target.closest('a')) {
        dlg.close();
      }
    };
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', onClick);
    return () => {
      dlg.removeEventListener('close', onClose);
      dlg.removeEventListener('click', onClick);
    };
  }, []);

  // Menu highlight pill
  useEffect(() => {
    const linkList = linksRef.current;
    const hl = highlightRef.current;
    if (!linkList || !hl) return;

    const moveTo = (a) => {
      hl.style.transform = `translateY(${a.offsetTop}px)`;
      hl.style.height = `${a.offsetHeight}px`;
      hl.style.opacity = '1';
    };
    const onLeave = () => {
      hl.style.opacity = '0';
    };
    const onFocusOut = (e) => {
      if (!linkList.contains(e.relatedTarget)) hl.style.opacity = '0';
    };

    const anchors = Array.from(linkList.querySelectorAll('a'));
    const listeners = anchors.map((a) => {
      const enter = () => moveTo(a);
      a.addEventListener('pointerenter', enter);
      a.addEventListener('focus', enter);
      return [a, enter];
    });
    linkList.addEventListener('pointerleave', onLeave);
    linkList.addEventListener('focusout', onFocusOut);

    return () => {
      listeners.forEach(([a, fn]) => {
        a.removeEventListener('pointerenter', fn);
        a.removeEventListener('focus', fn);
      });
      linkList.removeEventListener('pointerleave', onLeave);
      linkList.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const handleHashLink = (e, hash) => {
    e.preventDefault();
    closeMenu();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollToTarget = () => {
      const target = hash === '#top' ? document.body : document.getElementById(hash.slice(1));
      if (!target) return;
      if (window.miscLenis) {
        window.miscLenis.start();
        window.miscLenis.scrollTo(target === document.body ? 0 : target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      window.history.pushState(null, '', hash);
    };

    if (isHome) {
      requestAnimationFrame(scrollToTarget);
    } else {
      navigate('/' + hash);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <a
          className="brand"
          href={isHome ? '#top' : '/'}
          onClick={(e) => {
            if (isHome) handleHashLink(e, '#top');
            else {
              e.preventDefault();
              navigate('/');
            }
          }}
          aria-label="EXECRA, back to top"
        >
          <img src="/images/execra-logo.png" alt="" width="auto" height="1.75rem" />
        </a>
        <nav className="header-actions" aria-label="Quick links">
          <a
            className="header-control header-control--cta"
            aria-label="Contact"
            href={isHome ? '#contact' : '/#contact'}
            onClick={(e) => handleHashLink(e, '#contact')}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
              <path d="M3 5.5l7 5 7-5" />
            </svg>
            <span className="header-control__label--desktop">Contact</span>
          </a>
          <Link
            className={`header-control header-control--hide-sm${location.pathname.includes('about') ? ' is-current' : ''}`}
            to="/about"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="10" cy="7" r="3" />
              <path d="M4 17c.7-3 3-4.7 6-4.7s5.3 1.7 6 4.7" />
            </svg>
            <span className="header-control__label--desktop">About</span>
          </Link>
          <button
            className="header-control"
            type="button"
            data-menu-open=""
            aria-haspopup="dialog"
            aria-expanded={String(menuOpen)}
            aria-controls="site-menu"
            onClick={openMenu}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3.5 7.5h13M3.5 12.5h13" />
            </svg>
            <span>Menu</span>
          </button>
        </nav>
      </header>

      <dialog className="menu" id="site-menu" data-menu="" ref={menuRef} aria-label="Main navigation">
        <div className="menu__panel">
          <div className="menu__top">
            <span className="menu__title">Menu</span>
            <button className="menu__close" type="button" data-menu-close="" onClick={closeMenu} aria-label="Close navigation">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>
          <nav className="menu__links" ref={linksRef} aria-label="Main navigation">
            <span className="menu__highlight" ref={highlightRef} aria-hidden="true" />
            <a href={isHome ? '#top' : '/'} style={{ '--i': 0 }} onClick={(e) => handleHashLink(e, '#top')}>
              <span className="menu__index">01</span>
              <span>Execra</span>
            </a>
            <a href={isHome ? '#process' : '/#process'} style={{ '--i': 1 }} onClick={(e) => handleHashLink(e, '#process')}>
              <span className="menu__index">02</span>
              <span>How it works</span>
            </a>
            <a href={isHome ? '#work' : '/#work'} style={{ '--i': 2 }} onClick={(e) => handleHashLink(e, '#work')}>
              <span className="menu__index">03</span>
              <span>Work</span>
            </a>
            <a href={isHome ? '#pricing' : '/#pricing'} style={{ '--i': 3 }} onClick={(e) => handleHashLink(e, '#pricing')}>
              <span className="menu__index">04</span>
              <span>Pricing</span>
            </a>
            <a href={isHome ? '#faq' : '/#faq'} style={{ '--i': 4 }} onClick={(e) => handleHashLink(e, '#faq')}>
              <span className="menu__index">05</span>
              <span>FAQ</span>
            </a>
            <Link to="/about" style={{ '--i': 5 }} onClick={closeMenu}>
              <span className="menu__index">06</span>
              <span>About</span>
            </Link>
          </nav>
          <div className="menu__foot">
            <span className="status">Available for new projects</span>
          </div>
        </div>
      </dialog>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer" data-surface="paper">
        <div className="shell">
          <div className="footer__close">
            <p className="t-display lines" data-reveal="">
              <span><span>This is where the page ends.</span></span>
              <span><span className="soft">Your project starts here.</span></span>
            </p>
            <div className="btn-pair">
              <a
                className="btn"
                data-variant="primary"
                href={isHome ? '#contact' : '/#contact'}
                onClick={(e) => handleHashLink(e, '#contact')}
              >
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
              <a
                className="btn"
                data-variant="secondary"
                href={isHome ? '#pricing' : '/#pricing'}
                onClick={(e) => handleHashLink(e, '#pricing')}
              >
                <span className="btn__copy"><span className="btn__label">See pricing</span></span>
                <span className="btn__reveal" aria-hidden="true"><span className="btn__copy"><span className="btn__label">See pricing</span></span></span>
                <span className="btn__arrow" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div className="footer__grid">
            <div className="footer__brand">
              <a
                className="brand"
                href={isHome ? '#top' : '/'}
                style={{ width: 'fit-content' }}
                onClick={(e) => {
                  if (isHome) handleHashLink(e, '#top');
                  else {
                    e.preventDefault();
                    navigate('/');
                  }
                }}
              >
                <img src="/images/execra-logo.png" alt="" width="auto" height="1.75rem" loading="lazy" />
              </a>
              <p>Custom software, AI &amp; cloud engineering. Based in Gurgaon, India.</p>
              <span className="status">Available for new projects</span>
            </div>
            <nav className="footer__col" aria-label="Explore">
              <h2 className="footer__heading">Explore</h2>
              <a href={isHome ? '#process' : '/#process'} onClick={(e) => handleHashLink(e, '#process')}><span className="menu__index">01</span>How it works</a>
              <a href={isHome ? '#work' : '/#work'} onClick={(e) => handleHashLink(e, '#work')}><span className="menu__index">02</span>Work</a>
              <a href={isHome ? '#pricing' : '/#pricing'} onClick={(e) => handleHashLink(e, '#pricing')}><span className="menu__index">03</span>Pricing</a>
              <a href={isHome ? '#faq' : '/#faq'} onClick={(e) => handleHashLink(e, '#faq')}><span className="menu__index">04</span>FAQ</a>
              <Link to="/about"><span className="menu__index">05</span>About</Link>
            </nav>
            <nav className="footer__col" aria-label="Services">
              <h2 className="footer__heading">Services</h2>
              <Link to="/ux-design">UX Design</Link>
              <Link to="/web-development">Software &amp; AI</Link>
              <Link to="/digital-marketing">Digital Marketing</Link>
              <Link to="/career">Career</Link>
            </nav>
                      </div>

          <div className="footer__bottom">
            <span>© <span data-year="">2026</span> EXECRA — All rights reserved.</span>
            <span>execra.co.in · Gurgaon, India</span>
          </div>
        </div>
        <div className="footer__mark" aria-hidden="true">
          <canvas className="footer__particles" data-src="/images/execra-wordmark.svg" />
        </div>
      </footer>
    </>
  );
}

