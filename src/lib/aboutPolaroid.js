export function initAboutPolaroid() {
  const card = document.querySelector('[data-polaroid]');
  const stage = document.querySelector('[data-polaroid-stage]');
  if (!card || !stage) return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const zone = card.closest('.ab') || stage;
  const TILT = 13;
  const SHIFT = 8;
  const EASE = 0.1;
  const REST = 0.0005;

  const to = { x: 0, y: 0, on: 0 };
  const at = { x: 0, y: 0, on: 0 };
  let raf = 0;
  let disposed = false;

  const clamp = (n) => (n < -1 ? -1 : n > 1 ? 1 : n);

  function frame() {
    if (disposed) return;
    at.x += (to.x - at.x) * EASE;
    at.y += (to.y - at.y) * EASE;
    at.on += (to.on - at.on) * EASE;

    const s = card.style;
    s.setProperty('--pol-ry', (at.x * TILT).toFixed(2) + 'deg');
    s.setProperty('--pol-rx', (-at.y * TILT).toFixed(2) + 'deg');
    s.setProperty('--pol-px', (-at.x * SHIFT).toFixed(2) + 'px');
    s.setProperty('--pol-py', (-at.y * SHIFT).toFixed(2) + 'px');
    s.setProperty('--pol-sx', (-at.x * 16).toFixed(2) + 'px');
    s.setProperty('--pol-sy', (28 + at.on * 10).toFixed(2) + 'px');
    s.setProperty('--pol-lift', (at.on * -5).toFixed(2) + 'px');
    s.setProperty('--pol-sheen-x', (50 + at.x * 55).toFixed(1) + '%');
    s.setProperty('--pol-sheen-o', (at.on * 0.55).toFixed(3));

    const still =
      Math.abs(to.x - at.x) < REST &&
      Math.abs(to.y - at.y) < REST &&
      Math.abs(to.on - at.on) < REST;
    if (still) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function run() {
    if (!raf && !disposed) raf = requestAnimationFrame(frame);
  }

  function point(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = zone.getBoundingClientRect();
    if (!r.width || !r.height) return;
    to.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1);
    to.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1);
    to.on = 1;
    run();
  }

  function release() {
    to.x = 0;
    to.y = 0;
    to.on = 0;
    run();
  }

  zone.addEventListener('pointermove', point);
  zone.addEventListener('pointerleave', release);
  window.addEventListener('blur', release);

  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    zone.removeEventListener('pointermove', point);
    zone.removeEventListener('pointerleave', release);
    window.removeEventListener('blur', release);
  };
}

