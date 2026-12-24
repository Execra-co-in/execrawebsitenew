import { useNavigate } from 'react-router-dom';
import { scrollToElement } from './scroll';

/**
 * Custom hook for handling hash links across pages.
 * - If the target element exists on the current page (or we are on Home),
 *   scrolls directly to it using Lenis.
 * - Otherwise navigates to Home (preserving optional data-project-size as ?plan=...).
 */
export function useHashLink() {
  const navigate = useNavigate();

  const handleHashLink = (e, hash) => {
    e.preventDefault();
    const targetId = hash.slice(1);
    const isOnHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html';
    const localTarget = targetId === 'top' ? (isOnHomePage ? document.body : null) : document.getElementById(targetId);

    if (localTarget) {
      requestAnimationFrame(() => {
        scrollToElement(localTarget);
        window.history.pushState(null, '', hash);
      });
      return;
    }

    const plan = e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.projectSize : '';
    if (plan) {
      navigate(`/?plan=${encodeURIComponent(plan)}${hash}`);
    } else {
      navigate('/' + hash);
    }
  };

  return handleHashLink;
}
