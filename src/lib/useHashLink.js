import { useNavigate } from 'react-router-dom';

/**
 * Custom hook for handling hash links across pages.
 * On home page: scrolls smoothly to the target element using Lenis.
 * On other pages: navigates to /{hash} to show the home page section.
 */
export function useHashLink() {
  const navigate = useNavigate();

  const handleHashLink = (e, hash) => {
    e.preventDefault();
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

    // Check if we're on the home page by checking if the path is the home route.
    // Sections like #process, #work, #pricing, #faq only exist on the home page,
    // so on other pages we must navigate to /{hash} and let the router scroll there.
    const isOnHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html';

    if (isOnHomePage) {
      // If we're on home page, scroll to the target
      requestAnimationFrame(scrollToTarget);
    } else {
      // Navigate to home page with the hash
      navigate('/' + hash);
    }
  };

  return handleHashLink;
}