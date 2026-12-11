export function initProcessDial() {
  const section = document.querySelector('[data-pdial]');
  if (!section) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stage = section.querySelector('.pdial__stage');
  const steps = Array.from(section.querySelectorAll('.pdial__step'));
  const nums = Array.from(section.querySelectorAll('.pdial__num'));
  const wheel = section.querySelector('.pdial__wheel');
  const indexEl = section.querySelector('[data-pdial-index]');
  const canvas = section.querySelector('.pdial__particles');
  const LAST = steps.length - 1;
  if (LAST < 1) return () => {};

  const dialEl = section.querySelector('.pdial__dial');
  let stepAngle = 28;
  let dialDir = 1;
  const readDial = () => {
    if (!dialEl) return;
    const cs = getComputedStyle(dialEl);
    stepAngle = parseFloat(cs.getPropertyValue('--step-angle')) || 28;
    dialDir = parseFloat(cs.getPropertyValue('--dial-dir')) || 1;
  };
  const SPREAD = 62;
  const MAX_BLUR = 12;

  section.classList.add('is-dial');

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, '0');

  const GAP = 4;
  const DOT = 2;
  let COUNT = 0;
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  let W = 0;
  let H = 0;
  let sets = [];
  let px = new Float32Array(0);
  let py = px;
  let vx = px;
  let vy = px;
  let burst = px;
  let dotColor = '#8f54ad';
  const dotSize = DOT;
  const pointer = { x: -9999, y: -9999 };
  let disposed = false;

  const sample = (d, size) => {
    const off = document.createElement('canvas');
    off.width = off.height = size;
    const o = off.getContext('2d', { willReadFrequently: true });
    o.scale(size / 24, size / 24);
    o.lineWidth = 0.9;
    o.lineCap = 'round';
    o.lineJoin = 'round';
    o.strokeStyle = '#fff';
    o.stroke(new Path2D(d));
    const data = o.getImageData(0, 0, size, size).data;
    const pts = [];
    for (let y = 0; y < size; y += GAP) {
      for (let x = 0; x < size; x += GAP) {
        if (data[(y * size + x) * 4 + 3] > 128) pts.push([x, y]);
      }
    }
    for (let i = pts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pts[i], pts[j]] = [pts[j], pts[i]];
    }
    return pts;
  };

  let fieldSize = 0;
  const build = () => {
    if (!ctx || disposed) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = window.innerWidth >= 1024;
    fieldSize = Math.round(wide ? Math.min(W * 0.98, H * 0.93) : Math.min(W * 0.98, H * 0.96));
    const ox = wide ? W - fieldSize + fieldSize * 0.02 : (W - fieldSize) / 2;
    const oy = wide ? H - fieldSize : (H - fieldSize) / 2;
    const raw = steps.map((s) => sample(s.dataset.icon || '', fieldSize));
    COUNT = Math.max(1, ...raw.map((p) => p.length));
    sets = raw.map((pts) => {
      const out = new Float32Array(COUNT * 2);
      const n = pts.length || 1;
      for (let i = 0; i < COUNT; i++) {
        const p = pts[i % n] || [fieldSize / 2, fieldSize / 2];
        out[i * 2] = p[0] + ox;
        out[i * 2 + 1] = p[1] + oy;
      }
      return out;
    });
    px = new Float32Array(COUNT);
    py = new Float32Array(COUNT);
    vx = new Float32Array(COUNT);
    vy = new Float32Array(COUNT);
    burst = new Float32Array(COUNT * 2);
    for (let i = 0; i < COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.35 + Math.random() * 0.65;
      burst[i * 2] = Math.cos(a) * r;
      burst[i * 2 + 1] = Math.sin(a) * r;
    }
    const c = getComputedStyle(canvas).getPropertyValue('--dot-color').trim();
    if (c) dotColor = c;
  };

  const REACH = 175;
  const PUSH = 6500;
  const SPRING = 0.05;
  const FRICTION = 0.9;

  const stepParticles = (f) => {
    if (!sets.length || !ctx) return;
    const i0 = clamp(Math.floor(f), 0, LAST);
    const i1 = Math.min(i0 + 1, LAST);
    const raw = clamp(f - i0, 0, 1);
    const t = raw * raw * (3 - 2 * raw);
    const a = sets[i0];
    const b = sets[i1];
    const spread = Math.sin(Math.PI * t) * fieldSize * 0.32;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    for (let i = 0; i < COUNT; i++) {
      const hx = a[i * 2] + (b[i * 2] - a[i * 2]) * t + burst[i * 2] * spread;
      const hy = a[i * 2 + 1] + (b[i * 2 + 1] - a[i * 2 + 1]) * t + burst[i * 2 + 1] * spread;
      if (!reduced) {
        const dx = hx + px[i] - pointer.x;
        const dy = hy + py[i] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REACH * REACH) {
          const force = PUSH / Math.max(d2, 400);
          const d = Math.sqrt(d2) || 1;
          vx[i] += (dx / d) * force;
          vy[i] += (dy / d) * force;
        }
        vx[i] = (vx[i] - px[i] * SPRING) * FRICTION;
        vy[i] = (vy[i] - py[i] * SPRING) * FRICTION;
        px[i] += vx[i];
        py[i] += vy[i];
      }
      ctx.rect(hx + px[i], hy + py[i], dotSize, dotSize);
    }
    ctx.fill();
  };

  const onPointerMove = (e) => {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  };
  const onPointerLeave = () => {
    pointer.x = -9999;
    pointer.y = -9999;
  };
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerleave', onPointerLeave);

  const progress = () => {
    const r = section.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    return total > 0 ? clamp(-r.top / total, 0, 1) : 0;
  };

  let f = 0;
  let active = -1;
  const layout = () => {
    steps.forEach((s, i) => {
      const d = i - f;
      const dist = Math.min(Math.abs(d), 1);
      s.style.transform = `translateY(calc(-50% + ${(d * SPREAD).toFixed(3)}svh))`;
      const soft = Math.max(0, dist - 0.18) / 0.82;
      s.style.filter = soft > 0.005 ? `blur(${(soft * MAX_BLUR).toFixed(2)}px)` : 'none';
      s.style.opacity = (1 - dist * 0.97).toFixed(3);
      s.style.visibility = Math.abs(d) > 1.4 ? 'hidden' : '';
    });
    if (wheel) wheel.style.transform = `rotate(${(-dialDir * f * stepAngle).toFixed(3)}deg)`;
    const now = clamp(Math.round(f), 0, LAST);
    if (now !== active) {
      active = now;
      nums.forEach((n, i) => n.classList.toggle('is-active', i === now));
      steps.forEach((s, i) => s.classList.toggle('is-active', i === now));
      if (indexEl) indexEl.textContent = pad(now + 1);
    }
  };

  let visible = false;
  let running = false;
  let rafId = 0;
  let built = false;

  function firstBuild() {
    if (built) return;
    built = true;
    readDial();
    build();
    f = progress() * LAST;
    layout();
    stepParticles(f);
  }

  const frame = () => {
    if (!running || disposed) return;
    const target = progress() * LAST;
    f = target;
    layout();
    stepParticles(f);
    if (!visible) {
      running = false;
      return;
    }
    rafId = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (disposed || running || !visible) return;
    firstBuild();
    running = true;
    rafId = requestAnimationFrame(frame);
  };

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) wake();
    });
    io.observe(section);
  } else {
    visible = true;
    wake();
  }

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!built || disposed) return;
      readDial();
      build();
      wake();
    }, 150);
  };
  window.addEventListener('resize', onResize);

  const SNAP_IDLE = 380;
  const SNAP_RANGE = 0.3;
  const SNAP_TIME = 1.1;
  let snapTimer;
  let snapping = false;
  const easeOut = (t) => 1 - Math.pow(1 - t, 4);
  const snap = () => {
    if (disposed) return;
    const r = section.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    if (r.top > 0 || -r.top > total) return;
    const p = -r.top / total;
    const stepPos = p * LAST;
    const off = Math.round(stepPos) - stepPos;
    if (Math.abs(off) < 0.01 || Math.abs(off) > SNAP_RANGE) return;
    const top = window.scrollY + (off / LAST) * total;
    snapping = true;
    const done = () => {
      snapping = false;
    };
    if (window.miscLenis) {
      window.miscLenis.scrollTo(top, { duration: SNAP_TIME, easing: easeOut, onComplete: done });
    } else {
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      setTimeout(done, SNAP_TIME * 1000);
    }
  };
  const onScroll = () => {
    if (snapping) return;
    clearTimeout(snapTimer);
    snapTimer = setTimeout(snap, SNAP_IDLE);
  };
  const cancelSnap = () => {
    snapping = false;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', cancelSnap, { passive: true });
  window.addEventListener('touchstart', cancelSnap, { passive: true });

  const focusHandlers = [];
  steps.forEach((s, i) => {
    const fn = () => {
      requestAnimationFrame(() => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        const total = section.offsetHeight - window.innerHeight;
        window.scrollTo({ top: top + total * (i / LAST), behavior: 'instant' });
      });
    };
    s.addEventListener('focusin', fn);
    focusHandlers.push([s, fn]);
  });

  let near = null;
  if ('IntersectionObserver' in window) {
    near = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        near.disconnect();
        firstBuild();
      },
      { rootMargin: '100% 0px' }
    );
    near.observe(section);
  } else {
    firstBuild();
  }

  return () => {
    disposed = true;
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(resizeTimer);
    clearTimeout(snapTimer);
    if (io) io.disconnect();
    if (near) near.disconnect();
    stage.removeEventListener('pointermove', onPointerMove);
    stage.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('wheel', cancelSnap);
    window.removeEventListener('touchstart', cancelSnap);
    focusHandlers.forEach(([el, fn]) => el.removeEventListener('focusin', fn));
    section.classList.remove('is-dial');
  };
}

