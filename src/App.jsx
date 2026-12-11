import { Component, useLayoutEffect, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { initGlobalSite } from './lib/siteEffects';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import UxDesignPage from './pages/UxDesignPage';
import WebDevelopmentPage from './pages/WebDevelopmentPage';
import CareerPage from './pages/CareerPage';
import CaseStudyPage from './pages/CaseStudyPage';
import DigitalMarketingPage from './pages/DigitalMarketingPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollToTop = () => {
      if (window.miscLenis) {
        window.miscLenis.start();
        window.miscLenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    };

    if (hash && hash.length > 1) {
      // For hash links, wait for the target element to exist in the new page
      const targetId = hash.slice(1);
      const target = targetId === 'top' ? document.body : document.getElementById(targetId);

      if (target) {
        // Element exists, scroll immediately (synchronously in useLayoutEffect)
        if (window.miscLenis) {
          window.miscLenis.start();
          window.miscLenis.scrollTo(target === document.body ? 0 : target, { immediate: true });
        } else {
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      } else {
        // Element doesn't exist yet (e.g., new page still mounting), use rAF to wait for next paint
        requestAnimationFrame(() => {
          const el = targetId === 'top' ? document.body : document.getElementById(targetId);
          if (el) {
            if (window.miscLenis) {
              window.miscLenis.start();
              window.miscLenis.scrollTo(el === document.body ? 0 : el, { immediate: true });
            } else {
              el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            }
          } else {
            // Fallback: scroll to top if target still not found
            scrollToTop();
          }
        });
      }
    } else {
      // No hash - scroll to top synchronously before paint
      scrollToTop();
    }
  }, [pathname, hash]);

  return null;
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.locationKey !== this.props.locationKey) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '4rem 1.5rem', textAlign: 'center', fontFamily: 'var(--font)' }}>
          <h1 style={{ marginBottom: '1rem' }}>Something went wrong</h1>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.reload();
            }}
            style={{ padding: '0.75rem 1.5rem', cursor: 'pointer' }}
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppRoutes() {
  const location = useLocation();
  return (
    <ErrorBoundary locationKey={location.key}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about.html" element={<AboutPage />} />
        <Route path="/ux-design" element={<UxDesignPage />} />
        <Route path="/ux-design.html" element={<UxDesignPage />} />
        <Route path="/web-development" element={<WebDevelopmentPage />} />
        <Route path="/web-development.html" element={<WebDevelopmentPage />} />
        <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
        <Route path="/digital-marketing.html" element={<DigitalMarketingPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/career.html" element={<CareerPage />} />
        <Route path="/case-study" element={<CaseStudyPage studyKey="default" />} />
        <Route path="/case-study.html" element={<CaseStudyPage studyKey="default" />} />
        <Route path="/case-study_1.html" element={<CaseStudyPage studyKey="1" />} />
        <Route path="/case-study_2.html" element={<CaseStudyPage studyKey="2" />} />
        <Route path="/case-study_3.html" element={<CaseStudyPage studyKey="3" />} />
        <Route path="/case-study_4.html" element={<CaseStudyPage studyKey="4" />} />
        <Route path="/case-study_5.html" element={<CaseStudyPage studyKey="5" />} />
        <Route path="/case-study_6.html" element={<CaseStudyPage studyKey="6" />} />
        <Route path="/case-study/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default function App() {
  useEffect(() => {
    const cleanup = initGlobalSite();
    return cleanup;
  }, []);

  return (
    <BrowserRouter>
      <ScrollHandler />
      <AppRoutes />
    </BrowserRouter>
  );
}

