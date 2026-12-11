export function initAboutEq() {
  const word = document.querySelector('[data-eq]');
  const canvas = document.querySelector('[data-eq-canvas]');
  if (!word || !canvas || !canvas.getContext) return () => {};

  const ctx = canvas.getContext('2d');
  const host = word.closest('.apods__bg');
  const RAMP = [
    [0.0, 0.42],
    [0.4, 0.58],
    [0.62, 0.75],
    [0.8, 0.9],
  ];
  const UNLIT = 0.18;
  const BAR_W = 0.049;
  const BAR_GAP = 0.027;
  const SEG_H = 0.035;
  const SEG_GAP = 0.02;

  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const small = window.matchMedia('(max-width: 700px)');

  let w = 0;
  let h = 0;
  let dpr = 1;
  let raf = 0;
  let running = false;
  let visible = false;
  let disposed = false;
  let clock = 1.3;
  let last = 0;
  let playing = !!(window.miscSound && window.miscSound.sounding);
  let ink = 'rgb(20, 20, 20)';

  function readInk() {
    ink = getComputedStyle(word).color || 'rgb(20, 20, 20)';
  }

  function measure() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function font() {
    const cs = getComputedStyle(word);
    return `${cs.fontWeight} ${parseFloat(cs.fontSize)}px ${cs.fontFamily}`;
  }

  function level(i, t, n) {
    const a = Math.sin(t * 1.7 + i * 0.55);
    const b = Math.sin(t * 2.9 + i * 0.21 + 1.3);
    const c = Math.sin(t * 0.7 + i * 0.9 + 2.1);
    const edge = 0.65 + 0.35 * Math.sin((i / Math.max(1, n - 1)) * Math.PI);
    return Math.min(1, Math.max(0.08, (0.5 + 0.24 * a + 0.16 * b + 0.1 * c) * edge));
  }

  function bandAlpha(f) {
    for (let k = RAMP.length - 1; k >= 0; k--) {
      if (f >= RAMP[k][0]) return RAMP[k][1];
    }
    return RAMP[0][1];
  }

  function draw(now) {
    if (disposed || !w || !h) return;
    if (playing && !still.matches && now) {
      if (last) clock += (now - last) / 1000;
      last = now;
    } else {
      last = 0;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.font = font();
    const m = ctx.measureText(word.textContent);
    const th = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) || parseFloat(getComputedStyle(word).fontSize);
    const baseline = h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;

    const bw = Math.max(2, th * BAR_W);
    const bg = Math.max(1, th * BAR_GAP);
    const sh = Math.max(2, th * SEG_H);
    const sg = Math.max(1, th * SEG_GAP);
    const stepX = bw + bg;
    const stepY = sh + sg;

    const tw = m.width;
    const x0 = Math.max(0, (w - tw) / 2 - stepX);
    const x1 = Math.min(w, (w + tw) / 2 + stepX);
    const cols = Math.floor((x1 - x0) / stepX);
    const yTop = baseline - m.actualBoundingBoxAscent - sh;
    const yBot = baseline + m.actualBoundingBoxDescent + sh;
    const rows = Math.max(1, Math.floor((yBot - yTop) / stepY));

    ctx.fillStyle = ink;
    for (let i = 0; i < cols; i++) {
      const lv = level(i, clock, cols);
      const lit = Math.round(lv * rows);
      const x = x0 + i * stepX;
      for (let r = 0; r < rows; r++) {
        const y = yBot - (r + 1) * stepY;
        const f = r / rows;
        const isPeak = r === lit;
        ctx.globalAlpha = isPeak ? 1 : r < lit ? bandAlpha(f) : bandAlpha(f) * UNLIT;
        ctx.fillRect(x, y, bw, sh);
      }
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'destination-in';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#000';
    ctx.fillText(word.textContent, w / 2, baseline);
    ctx.globalCompositeOperation = 'source-over';
  }

  function frame(now) {
    if (disposed) return;
    draw(now);
    if (!running || still.matches || !playing) {
      raf = 0;
      last = 0;
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || !w || disposed) return;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function apply() {
    if (disposed) return;
    const on = !small.matches;
    running = on && visible;
    if (host) host.classList.toggle('is-eq', on);
    canvas.hidden = !on;
    if (!on) {
      stop();
      return;
    }
    if (!measure()) return;
    if (running) start();
    else {
      stop();
      requestAnimationFrame(draw);
    }
  }

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (es) => {
        visible = es[0].isIntersecting;
        running = visible && !small.matches;
        if (running) start();
        else stop();
      },
      { rootMargin: '20% 0px' }
    );
    io.observe(canvas);
  } else {
    visible = true;
  }

  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  readInk();
  ready.then(apply);

  const onResize = () => {
    if (measure()) requestAnimationFrame(draw);
  };
  const onSound = (e) => {
    playing = !!(e.detail && e.detail.sounding);
    if (running && playing) start();
  };

  window.addEventListener('resize', onResize);
  window.addEventListener('soundchange', onSound);
  small.addEventListener('change', apply);
  still.addEventListener('change', apply);

  return () => {
    disposed = true;
    stop();
    if (io) io.disconnect();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('soundchange', onSound);
    small.removeEventListener('change', apply);
    still.removeEventListener('change', apply);
  };
}

