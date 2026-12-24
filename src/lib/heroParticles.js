export const miscDots = {
  GAP: 4,
  DOT: 2,
  REACH: 175,
  PUSH: 6500,
  color(el) {
    return (
      getComputedStyle(el).getPropertyValue('--dot-color').trim() ||
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() ||
      '#8f54ad'
    );
  },
  reduced: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
};

if (typeof window !== 'undefined') {
  window.miscDots = miscDots;
}

export function initParticles(options) {
  const D = miscDots;
  const o = Object.assign(
    {
      canvas: '.hero__particles',
      container: '.hero',
      src: '/images/execra-mark.svg',
      source: null,
      gap: D.GAP,
      dot: D.DOT,
      align: 'center',
      inset: 0,
      mode: 'threshold',
      threshold: 0.55,
      minDot: 0.5,
      maxDot: 3.1,
      black: 0,
      white: 1,
      gamma: 1,
      cut: 0.06,
      square: false,
      fill: null,
      place: null,
      spring: 0.02,
      friction: 0.93,
      assemble: null,
    },
    options || {}
  );

  const pick = (v) => (typeof v === 'string' ? document.querySelector(v) : v);
  const canvas = pick(o.canvas);
  const host = pick(o.container);
  if (!canvas || !host || !canvas.getContext) return null;

  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const REACH = D.REACH;
  const PUSH = D.PUSH;

  let n = 0;
  let hx, hy, sx, sy, ox, oy, vx, vy, ds, dl, bx, by;
  let width = 0;
  let height = 0;
  let fieldSize = 0;
  let bounds = null;
  let visible = false;
  let running = false;
  let disposed = false;
  let rafId = 0;
  let held = !!o.assemble && !reduced;
  let formAt = -1;
  let formFrom = null;
  const FORM = 1500;
  const STAGGER = 650;
  const pointer = { x: -9999, y: -9999 };

  const image = o.source ? null : new Image();

  const build = () => {
    if (disposed) return;
    n = 0;
    if (!canvas.offsetParent && getComputedStyle(canvas).display === 'none') return;

    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let size;
    let sizeY;
    if (o.source) {
      size = Math.round(width);
      sizeY = Math.round(height);
    } else {
      const placed = o.place ? o.place(width, height) : null;
      size = Math.round(
        placed
          ? placed.size
          : o.fill
            ? o.fill(width, height)
            : Math.min(height * 1.45, width * 0.95)
      );
      const ratio =
        !o.square && image.naturalWidth && image.naturalHeight
          ? image.naturalHeight / image.naturalWidth
          : 1;
      sizeY = Math.round(size * ratio);
    }
    if (size < 40) return;
    fieldSize = Math.max(size, sizeY);

    const off = document.createElement('canvas');
    off.width = size;
    off.height = sizeY;
    const octx = off.getContext('2d', { willReadFrequently: true });

    if (o.source) {
      o.source(octx, size, sizeY);
    } else if (o.square && image.naturalWidth && image.naturalHeight) {
      const s = Math.min(image.naturalWidth, image.naturalHeight);
      octx.drawImage(
        image,
        (image.naturalWidth - s) / 2,
        (image.naturalHeight - s) / 2,
        s,
        s,
        0,
        0,
        size,
        size
      );
    } else {
      octx.drawImage(image, 0, 0, size, sizeY);
    }

    let data;
    try {
      data = octx.getImageData(0, 0, size, sizeY).data;
    } catch (err) {
      canvas.style.display = 'none';
      return;
    }

    const inset = typeof o.inset === 'function' ? o.inset(width, height) : o.inset;
    const placed = !o.source && o.place ? o.place(width, height) : null;
    const originX = o.source
      ? 0
      : placed
        ? Math.round(placed.x)
        : o.align === 'right'
          ? Math.round(width - size - inset)
          : Math.round((width - size) / 2);
    const originY = o.source
      ? 0
      : placed
        ? Math.round(placed.y)
        : Math.round((height - sizeY) / 2);

    const halftone = o.mode === 'halftone';
    const span = Math.max(0.0001, o.white - o.black);
    const invGamma = 1 / o.gamma;
    const px = [];
    const py = [];
    const ps = [];
    for (let y = 0; y < sizeY; y += o.gap) {
      for (let x = 0; x < size; x += o.gap) {
        const i = (y * size + x) * 4;
        if (data[i + 3] < 128) continue;
        const lum = (data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722) / 255;
        let s;
        if (halftone) {
          let t = (lum - o.black) / span;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          if (invGamma !== 1) t = Math.pow(t, invGamma);
          if (t < o.cut) continue;
          s = o.minDot + (o.maxDot - o.minDot) * t;
        } else {
          if (lum < o.threshold) continue;
          s = o.dot;
        }
        px.push(originX + x);
        py.push(originY + y);
        ps.push(s);
      }
    }

    n = px.length;
    hx = Float32Array.from(px);
    hy = Float32Array.from(py);
    ds = Float32Array.from(ps);
    sx = new Float32Array(n);
    sy = new Float32Array(n);
    ox = new Float32Array(n);
    oy = new Float32Array(n);
    vx = new Float32Array(n);
    vy = new Float32Array(n);
    dl = new Float32Array(n);
    bx = new Float32Array(n);
    by = new Float32Array(n);
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.35 + Math.random() * 0.65;
      bx[i] = Math.cos(a) * r;
      by[i] = Math.sin(a) * r;
      dl[i] = Math.random() * STAGGER;
      if (hx[i] < x0) x0 = hx[i];
      if (hx[i] > x1) x1 = hx[i];
      if (hy[i] < y0) y0 = hy[i];
      if (hy[i] > y1) y1 = hy[i];
    }
    bounds = n ? { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) } : null;
    if (formAt >= 0) placeStarts();
  };

  const placeStarts = () => {
    const hr = host.getBoundingClientRect();
    const r = formFrom;
    for (let i = 0; i < n; i++) {
      if (r && bounds) {
        sx[i] = r.left - hr.left + ((hx[i] - bounds.x) / bounds.w) * r.width;
        sy[i] = r.top - hr.top + ((hy[i] - bounds.y) / bounds.h) * r.height;
      } else {
        sx[i] = hx[i] + bx[i] * fieldSize * 0.55;
        sy[i] = hy[i] + by[i] * fieldSize * 0.55;
      }
    }
  };

  let dotColor = D.color(canvas);
  const onThemeChange = () => {
    dotColor = D.color(canvas);
    draw(performance.now());
  };
  window.addEventListener('themechange', onThemeChange);

  const easeOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const draw = (now, physics) => {
    ctx.clearRect(0, 0, width, height);
    if (held || !n) return false;
    let busy = false;
    const forming = formAt >= 0;
    const at = forming ? now - formAt : 0;
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      let x = hx[i];
      let y = hy[i];
      if (forming) {
        const t = Math.min(1, Math.max(0, (at - dl[i]) / FORM));
        if (t < 1) {
          busy = true;
          const e = easeOut(t);
          x = sx[i] + (x - sx[i]) * e;
          y = sy[i] + (y - sy[i]) * e;
        }
      }
      if (physics) {
        const dx = x + ox[i] - pointer.x;
        const dy = y + oy[i] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REACH * REACH) {
          const force = PUSH / Math.max(d2, 400);
          const d = Math.sqrt(d2) || 1;
          vx[i] += (dx / d) * force;
          vy[i] += (dy / d) * force;
        }
        vx[i] = (vx[i] - ox[i] * o.spring) * o.friction;
        vy[i] = (vy[i] - oy[i] * o.spring) * o.friction;
        ox[i] += vx[i];
        oy[i] += vy[i];
        if (!busy && (vx[i] > 0.02 || vx[i] < -0.02 || vy[i] > 0.02 || vy[i] < -0.02)) {
          busy = true;
        }
      }
      ctx.rect(x + ox[i], y + oy[i], ds[i], ds[i]);
    }
    ctx.fill();
    if (forming && at > FORM + STAGGER) formAt = -1;
    return busy;
  };

  const step = (now) => {
    if (!running || disposed) return;
    const busy = draw(now, !reduced);
    if (!visible || !busy) {
      running = false;
      return;
    }
    rafId = requestAnimationFrame(step);
  };

  const wake = () => {
    if (disposed || running || reduced || !visible || !n) return;
    running = true;
    rafId = requestAnimationFrame(step);
  };

  const form = (from) => {
    if (!held || disposed) return;
    held = false;
    if (reduced) {
      draw(performance.now());
      return;
    }
    formFrom = from && from.width ? from : null;
    formAt = performance.now();
    placeStarts();
    wake();
  };

  const onPointerMove = (e) => {
    const rect = host.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    wake();
  };
  const onPointerLeave = () => {
    pointer.x = -9999;
    pointer.y = -9999;
  };
  host.addEventListener('pointermove', onPointerMove);
  host.addEventListener('pointerleave', onPointerLeave);

  let ready = false;
  let viewed = false;
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && entries[0].intersectionRatio > 0) viewed = true;
        if (visible && ready && o.assemble === 'view') form(null);
        if (visible) wake();
      },
      { threshold: [0, 0.35] }
    );
    io.observe(host);
  } else {
    visible = true;
  }

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (disposed) return;
      build();
      draw(performance.now());
      wake();
    }, 200);
  };
  window.addEventListener('resize', onResize);

  const begin = () => {
    if (disposed) return;
    build();
    ready = true;
    draw(performance.now());
    if (o.assemble === 'view') {
      if (viewed || !('IntersectionObserver' in window)) form(null);
    } else if (o.assemble && typeof o.assemble.then === 'function') {
      o.assemble.then(form, () => form(null));
    }
    wake();
  };

  if (o.source) {
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fonts.then(begin, begin);
  } else {
    image.addEventListener('load', begin);
    image.src = o.src;
  }

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(resizeTimer);
    if (io) io.disconnect();
    window.removeEventListener('themechange', onThemeChange);
    window.removeEventListener('resize', onResize);
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerleave', onPointerLeave);
    if (image) image.removeEventListener('load', begin);
  };

  return {
    rebuild: () => {
      build();
      draw(performance.now());
    },
    form,
    wake,
    dispose,
  };
}

if (typeof window !== 'undefined') {
  window.initParticles = initParticles;
}

export function initHeroParticlesPage() {
  const cleanups = [];

  const heroCanvas = document.querySelector('.hero__particles');
  if (heroCanvas) {
    const loaderIcon = () => {
      const stage = document.querySelector('#loader .loader__stage');
      if (!stage) return null;
      const r = stage.getBoundingClientRect();
      const half = parseFloat(getComputedStyle(stage).getPropertyValue('--glass-icon-half')) || 0;
      if (!half || !r.width) return null;
      const scale = r.width / window.innerWidth;
      const m = half * scale * 0.704;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2 + half * scale * 0.078;
      return new DOMRect(cx - m, cy - m, m * 2, m * 2);
    };
    const intro = window.miscIntro || Promise.resolve();
    const right = heroCanvas.dataset.align === 'right';
    const api = initParticles(
      Object.assign(
        {
          assemble: intro.then(loaderIcon),
        },
        right
          ? {
              align: 'right',
              fill: (w, h) => (w < 1024 ? Math.min(h * 1.1, w * 1.38) : Math.min(h * 2, w * 1.05)),
              inset: (w) => (w < 1024 ? -w * 0.28 : -w * 0.3),
            }
          : {}
      )
    );
    if (api) cleanups.push(api.dispose);
  }

  const footerMark = document.querySelector('.footer__particles');
  if (footerMark) {
    let footerApi = null;
    let footerObserverDisconnected = false;
    const initFooterMark = () => {
      footerApi = initParticles({
        canvas: footerMark,
        container: '.footer__mark',
        src: '/images/execra-wordmark.svg',
        fill: (w) => w,
        assemble: 'view',
      });
    };
    if ('IntersectionObserver' in window) {
      const near = new IntersectionObserver(
        (entries) => {
          if (!entries[0].isIntersecting) return;
          if (footerObserverDisconnected) return;
          footerObserverDisconnected = true;
          near.disconnect();
          initFooterMark();
        },
        { rootMargin: '100% 0px' }
      );
      near.observe(footerMark);
      cleanups.push(() => {
        if (!footerObserverDisconnected) {
          footerObserverDisconnected = true;
          near.disconnect();
        }
        if (footerApi) footerApi.dispose();
      });
    } else {
      initFooterMark();
      cleanups.push(() => {
        if (footerApi) footerApi.dispose();
      });
    }
  }

  document.querySelectorAll('[data-dotcover]').forEach((cover) => {
    const word = cover.dataset.dotcover;
    if (!word) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'dotcover__dots';
    canvas.setAttribute('aria-hidden', 'true');
    cover.appendChild(canvas);
    let coverApi = null;
    let coverObserverDisconnected = false;
    const init = () => {
      coverApi = initParticles({
        canvas,
        container: cover,
        assemble: 'view',
        spring: 0.04,
        friction: 0.9,
        source: (ctx, w, h) => {
          const family = getComputedStyle(cover).fontFamily;
          let size = h * 0.62;
          ctx.font = `600 ${size}px ${family}`;
          if ('letterSpacing' in ctx) ctx.letterSpacing = `${(-0.05 * size).toFixed(1)}px`;
          const tw = ctx.measureText(word).width;
          if (tw > w * 0.82) {
            size *= (w * 0.82) / tw;
            ctx.font = `600 ${size}px ${family}`;
            if ('letterSpacing' in ctx) ctx.letterSpacing = `${(-0.05 * size).toFixed(1)}px`;
          }
          ctx.fillStyle = '#fff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(word, w / 2, h / 2 + size * 0.04);
        },
      });
      if (coverApi) cover.classList.add('is-dotted');
    };
    if ('IntersectionObserver' in window) {
      const near = new IntersectionObserver(
        (entries) => {
          if (!entries[0].isIntersecting) return;
          if (coverObserverDisconnected) return;
          coverObserverDisconnected = true;
          near.disconnect();
          init();
        },
        { rootMargin: '50% 0px' }
      );
      near.observe(cover);
      cleanups.push(() => {
        if (!coverObserverDisconnected) {
          coverObserverDisconnected = true;
          near.disconnect();
        }
        if (coverApi) coverApi.dispose();
        // Idempotent canvas removal
        if (canvas.parentElement) {
          canvas.remove();
        }
      });
    } else {
      init();
      cleanups.push(() => {
        if (coverApi) coverApi.dispose();
        // Idempotent canvas removal
        if (canvas.parentElement) {
          canvas.remove();
        }
      });
    }
  });

  const D = miscDots;
  document.querySelectorAll('[data-seam]').forEach((section) => {
    const prev = section.previousElementSibling;
    if (!prev) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'seam';
    canvas.setAttribute('aria-hidden', 'true');
    section.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const G = D.GAP;
    const ph1 = Math.random() * 6.28;
    const ph2 = Math.random() * 6.28;
    const rand = (x, y) => {
      const v = Math.sin(x * 12.9898 + y * 78.233 + ph1 * 37.719) * 43758.5453;
      return v - Math.floor(v);
    };

    const draw = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = r.width;
      const H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const stops = getComputedStyle(prev).getPropertyValue('--seam-stops').trim();
      if (stops) {
        const g = ctx.createLinearGradient(0, 0, W, 0);
        stops.split(',').forEach((st) => {
          const [c, at] = st.trim().split(/\s+/);
          g.addColorStop(Math.min(1, Math.max(0, parseFloat(at) / 100)), c);
        });
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = getComputedStyle(prev).backgroundColor;
      }
      ctx.fillRect(0, 0, W, G);
      ctx.beginPath();
      for (let y = G; y < H; y += G) {
        for (let x = 0; x < W; x += G) {
          const reach = 0.72 + 0.28 * Math.sin(x * 0.011 + ph1) * Math.sin(x * 0.0043 + ph2);
          const t = y / (H * reach);
          const v = (1 - t) * 1.5 - rand(x, y) * 0.55;
          if (v <= 0) continue;
          const s = v >= 0.85 ? G : v >= 0.45 ? 3 : D.DOT;
          ctx.rect(x, y, s, s);
        }
      }
      ctx.fill();
    };

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(draw, 200);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('themechange', draw);
    draw();
    cleanups.push(() => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('themechange', draw);
      // Idempotent canvas removal
      if (canvas.parentElement) {
        canvas.remove();
      }
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

