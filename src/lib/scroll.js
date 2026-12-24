export function scrollToElement(target, { immediate = false } = {}) {
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isImmediate = immediate || reduced;
  const top = target === document.body ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY);

  if (window.miscLenis) {
    window.miscLenis.resize();
    window.miscLenis.start();
    if (isImmediate) {
      window.scrollTo({ top, behavior: 'instant' });
      window.miscLenis.scrollTo(top, { immediate: true, force: true });
    } else {
      window.miscLenis.scrollTo(target === document.body ? 0 : target, { offset: 0, force: true });
    }
  } else {
    if (isImmediate) {
      window.scrollTo({ top, behavior: 'instant' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
