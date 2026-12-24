import { Component, Suspense, lazy, useLayoutEffect, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { initGlobalSite } from './lib/siteEffects';
import { scrollToElement } from './lib/scroll';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const UxDesignPage = lazy(() => import('./pages/UxDesignPage'));
const WebDevelopmentPage = lazy(() => import('./pages/WebDevelopmentPage'));
const CareerPage = lazy(() => import('./pages/CareerPage'));
const DigitalMarketingPage = lazy(() => import('./pages/DigitalMarketingPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollHandler() {
  const { pathname, hash, search } = useLocation();

  useLayoutEffect(() => {
    if (!hash || hash.length <= 1) {
      scrollToElement(document.body, { immediate: true });
      return;
    }

    const targetId = hash.slice(1);
    const align = () => {
      const el = targetId === 'top' ? document.body : document.getElementById(targetId);
      if (el) scrollToElement(el, { immediate: true });
    };

    // Align after HomePage useEffect adds .is-dial / .is-orbit pinned heights
    const raf1 = requestAnimationFrame(align);
    const t1 = setTimeout(align, 80);
    const t2 = setTimeout(align, 250);
    const t3 = setTimeout(align, 500);

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname, hash, search]);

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
      <Suspense fallback={null}>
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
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

