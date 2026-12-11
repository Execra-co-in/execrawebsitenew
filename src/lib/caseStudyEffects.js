export function initCaseStudyEffects() {
  const cleanups = [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Video loop play/pause observer & toggle buttons
  const videos = Array.from(document.querySelectorAll('.cs-media video'));
  if (videos.length) {
    let io = null;
    if ('IntersectionObserver' in window && !prefersReduced) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting && !target.dataset.paused) target.play().catch(() => {});
            else target.pause();
          }),
        { threshold: 0.2 }
      );
      videos.forEach((v) => io.observe(v));
      cleanups.push(() => io.disconnect());
    }

    const ICON_PAUSE =
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>';
    const ICON_PLAY =
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7z"/></svg>';

    document.querySelectorAll('.cs-media').forEach((wrap) => {
      const v = wrap.querySelector('video');
      const btn = wrap.querySelector('.cs-media__toggle');
      if (!v || !btn) return;
      const sync = () => {
        const paused = !!v.dataset.paused;
        btn.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
        btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
      };
      const onClick = () => {
        if (v.dataset.paused) {
          delete v.dataset.paused;
          v.play().catch(() => {});
        } else {
          v.dataset.paused = '1';
          v.pause();
        }
        sync();
      };
      btn.addEventListener('click', onClick);
      sync();
      cleanups.push(() => btn.removeEventListener('click', onClick));
    });
  }

  // Scroll-driven stage expand & gallery parallax
  const stage = document.querySelector('.cs-stage');
  const gallery = document.querySelector('[data-cs-gallery]');
  const shots = gallery ? Array.from(gallery.querySelectorAll('.cs-shot')) : [];
  const PARALLAX = [
    [-60, 60],
    [80, -80],
    [-50, 70],
    [40, -110],
  ];

  if (!prefersReduced && (stage || shots.length)) {
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    let raf = 0;
    const render = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      if (stage) {
        const { top } = stage.getBoundingClientRect();
        const p = clamp((vh * 0.9 - top) / (vh * 0.65), 0, 1);
        stage.style.setProperty('--p', p.toFixed(4));
      }
      if (shots.length) {
        shots.forEach((shot, i) => {
          const [from, to] = PARALLAX[i % PARALLAX.length];
          const r = shot.getBoundingClientRect();
          const t = clamp((vh - r.top) / (vh + r.height), 0, 1);
          shot.style.setProperty('--py', (from + (to - from) * t).toFixed(1) + 'px');
        });
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    cleanups.push(() => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    });
  } else if (stage) {
    stage.style.setProperty('--p', '1');
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

