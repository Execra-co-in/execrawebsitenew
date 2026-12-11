import Lenis from 'lenis';

export function initGlobalSite() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups = [];

  let lenis = null;
  if (!reduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    window.miscLenis = lenis;
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    cleanups.push(() => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.miscLenis === lenis) delete window.miscLenis;
    });
  }

  // Cursor halo canvas
  if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;mix-blend-mode:difference';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const G = 4;
    const R = 40;
    const LIFE = 750;
    const STEP = 6;
    const MAX = 90;
    const ALPHA = 0.22;
    const rand = (x, y) => {
      const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };

    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    const touched = [];
    const stamps = [];
    let last = null;
    let running = false;
    let disposed = false;
    let rafId = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      cols = Math.ceil(window.innerWidth / G) + 1;
      rows = Math.ceil(window.innerHeight / G) + 1;
      field = new Float32Array(cols * rows);
    };
    resize();
    window.addEventListener('resize', resize);

    const frame = (now) => {
      if (disposed) return;
      while (stamps.length && now - stamps[0].born >= LIFE) stamps.shift();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!stamps.length) {
        running = false;
        return;
      }

      for (const st of stamps) {
        const k = 1 - (now - st.born) / LIFE;
        const r = R * (0.3 + 0.7 * k);
        const s = k * k;
        const c0 = Math.max(0, Math.floor((st.x - r) / G));
        const c1 = Math.min(cols - 1, Math.floor((st.x + r) / G));
        const r0 = Math.max(0, Math.floor((st.y - r) / G));
        const r1 = Math.min(rows - 1, Math.floor((st.y + r) / G));
        for (let cy = r0; cy <= r1; cy++) {
          for (let cx = c0; cx <= c1; cx++) {
            const d = Math.hypot(cx * G + G / 2 - st.x, cy * G + G / 2 - st.y) / r;
            if (d >= 1) continue;
            const v = s * (1 - d);
            const i = cy * cols + cx;
            if (field[i] === 0) touched.push(i);
            if (v > field[i]) field[i] = v;
          }
        }
      }

      ctx.globalAlpha = ALPHA;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      for (const i of touched) {
        const cx = (i % cols) * G;
        const cy = Math.floor(i / cols) * G;
        const v = field[i] * 1.35 - rand(cx, cy) * 0.6;
        field[i] = 0;
        if (v <= 0) continue;
        const s = v >= 0.7 ? 3 : 2;
        ctx.rect(cx, cy, s, s);
      }
      touched.length = 0;
      ctx.fill();
      rafId = requestAnimationFrame(frame);
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();
      if (!last) {
        last = { x, y };
        stamps.push({ x, y, born: now });
      } else {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        const n = Math.floor(dist / STEP);
        for (let s = 1; s <= n; s++) {
          const f = (s * STEP) / dist;
          stamps.push({ x: last.x + dx * f, y: last.y + dy * f, born: now });
        }
        if (n) last = stamps[stamps.length - 1];
      }
      const head = stamps[stamps.length - 1];
      if (head) head.born = now;
      if (stamps.length > MAX) stamps.splice(0, stamps.length - MAX);
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(frame);
      }
    };
    const onPointerLeave = () => {
      last = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    cleanups.push(() => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      // Idempotent removal - check if canvas is still in DOM
      if (canvas.parentElement) {
        canvas.remove();
      }
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

export function initPageEffects() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups = [];
  const lenis = window.miscLenis || null;

  // Clocks & year
  const clocks = document.querySelectorAll('[data-local-time]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    });
    const tick = () => clocks.forEach((el) => { el.textContent = fmt.format(new Date()); });
    tick();
    const timer = setInterval(tick, 15000);
    cleanups.push(() => clearInterval(timer));
  }
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Intro resolved immediately (no opening loader/shutters)
  const introDelay = 0;
  window.miscIntro = Promise.resolve();

  // Reveal on scroll
  const revealables = document.querySelectorAll('[data-reveal]');
  if (revealables.length) {
    if (!('IntersectionObserver' in window) || reduced) {
      revealables.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.05 }
      );
      revealables.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }
  }

  // Process rail
  const process = document.querySelector('[data-process]');
  if (process) {
    const steps = Array.from(process.querySelectorAll('.step'));
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = process.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      process.style.setProperty('--progress', p.toFixed(3));
      steps.forEach((step, i) => step.classList.toggle('is-passed', p >= (i + 0.5) / steps.length));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    });
  }

  // Contact service exclusive lock
  const serviceChecks = Array.from(document.querySelectorAll('.cservice input[name="service"]'));
  const notSure = document.querySelector('.cservice input[value="not-sure"]');
  if (serviceChecks.length && notSure) {
    const syncLock = () => {
      serviceChecks.forEach((cb) => {
        if (cb !== notSure) cb.disabled = notSure.checked;
      });
    };
    const handlers = serviceChecks.map((cb) => {
      const fn = () => {
        if (cb === notSure && cb.checked) {
          serviceChecks.forEach((o) => {
            if (o !== notSure) o.checked = false;
          });
        } else if (cb.checked) {
          notSure.checked = false;
        }
        syncLock();
      };
      cb.addEventListener('change', fn);
      return [cb, fn];
    });
    cleanups.push(() => handlers.forEach(([cb, fn]) => cb.removeEventListener('change', fn)));
  }

  // Scroll-linked effects
  const scrollers = [];
  let scrollQueued = false;
  const runScrollers = () => {
    scrollQueued = false;
    const vh = window.innerHeight;
    scrollers.forEach((fn) => fn(vh));
  };
  const queueScroll = () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(runScrollers);
    }
  };

  // Wordmark fit & turn
  const turnOut = document.querySelector('.wordmark__word[data-turn="out"]');
  const turnIn = document.querySelector('.wordmark__word[data-turn="in"]');
  if (turnOut) {
    const words = [turnOut, turnIn].filter(Boolean);
    const row = turnOut.parentElement;
    const fitWordmark = () => {
      words.forEach((w) => {
        w.style.fontSize = '';
      });
      const avail = row.getBoundingClientRect().width;
      const need = Array.from(turnOut.children).reduce((sum, s) => sum + s.getBoundingClientRect().width, 0);
      if (!avail || need <= avail) return;
      const size = parseFloat(getComputedStyle(turnOut).fontSize) * (avail / need) * 0.99;
      words.forEach((w) => {
        w.style.fontSize = `${size}px`;
      });
    };
    fitWordmark();
    if (document.fonts) {
      document.fonts.ready.then(fitWordmark);
      document.fonts.addEventListener('loadingdone', fitWordmark);
    }
    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(fitWordmark);
      ro.observe(row);
    } else {
      window.addEventListener('resize', fitWordmark);
    }
    cleanups.push(() => {
      if (document.fonts) document.fonts.removeEventListener('loadingdone', fitWordmark);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', fitWordmark);
    });
  }

  if (turnOut && turnIn && !reduced) {
    const outs = Array.from(turnOut.children);
    const ins = Array.from(turnIn.children);
    scrollers.push((vh) => {
      const reach = vh * 1.0;
      const y = window.scrollY - vh * 0.1;
      outs.forEach((el, i) => {
        const start = reach * i * 0.04;
        const end = reach * (0.55 + i * 0.04);
        const t = Math.min(1, Math.max(0, (y - start) / (end - start)));
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        el.style.setProperty('--t', eased.toFixed(4));
        if (ins[i]) ins[i].style.setProperty('--t', eased.toFixed(4));
      });
    });
  }

  // Parallax
  const parallax = Array.from(document.querySelectorAll('[data-parallax]'));
  if (parallax.length && !reduced) {
    scrollers.push((vh) => {
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        el.style.setProperty('--py', `${(p * 5).toFixed(2)}%`);
      });
    });
  }

  // Statement sweep
  document.querySelectorAll('[data-sweep]').forEach((el) => {
    if (el.dataset.swept === '1') return;
    el.dataset.swept = '1';
    const words = [];
    const wrap = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            const w = document.createElement('span');
            w.className = 'w' + (node.classList && node.classList.contains('accent') ? ' w--accent' : '');
            w.textContent = part;
            words.push(w);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) {
          wrap(child);
        }
      });
    };
    wrap(el);
    if (reduced) {
      words.forEach((w) => w.classList.add('is-lit'));
      return;
    }
    scrollers.push((vh) => {
      const r = el.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    });
  });

  if (scrollers.length) {
    window.addEventListener('scroll', queueScroll, { passive: true });
    window.addEventListener('resize', queueScroll);
    runScrollers();
    cleanups.push(() => {
      window.removeEventListener('scroll', queueScroll);
      window.removeEventListener('resize', queueScroll);
    });
  }

  // Rolling digits
  const tickers = document.querySelectorAll('[data-ticker]');
  if (tickers.length) {
    const build = (el) => {
      if (el.classList.contains('ticker')) return;
      const text = el.textContent;
      el.textContent = '';
      el.classList.add('ticker');
      const src = document.createElement('span');
      src.className = 'ticker__src';
      src.textContent = text;
      const vis = document.createElement('span');
      vis.className = 'ticker__vis';
      vis.setAttribute('aria-hidden', 'true');
      let d = 0;
      for (const ch of text) {
        if (/\d/.test(ch)) {
          const col = document.createElement('span');
          col.className = 'ticker__col';
          const reel = document.createElement('span');
          reel.className = 'ticker__reel';
          const n = 10 + Number(ch);
          reel.style.setProperty('--n', n);
          reel.style.setProperty('--i', d++);
          for (let k = 0; k <= n; k++) {
            const s = document.createElement('span');
            s.textContent = k % 10;
            reel.appendChild(s);
          }
          col.appendChild(reel);
          vis.appendChild(col);
        } else {
          const s = document.createElement('span');
          s.textContent = ch;
          vis.appendChild(s);
        }
      }
      el.append(src, vis);
    };
    tickers.forEach((el) => {
      if (reduced) return;
      build(el);
      const roll = () =>
        (el.closest('.hero') ? window.miscIntro : Promise.resolve()).then(() =>
          setTimeout(() => el.classList.add('is-rolled'), el.closest('.hero') ? introDelay + 350 : 150)
        );
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            if (!entries[0].isIntersecting) return;
            io.disconnect();
            roll();
          },
          { threshold: 0.6 }
        );
        io.observe(el);
        cleanups.push(() => io.disconnect());
      } else {
        roll();
      }
    });
  }

  // Menu section spy
  const menuLinks = Array.from(document.querySelectorAll('.menu__links a[href^="#"]'));
  if (menuLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map(menuLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = byId.get(entry.target.id);
          if (link) link.classList.toggle('is-here', entry.isIntersecting);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    byId.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s) spy.observe(s);
    });
    cleanups.push(() => spy.disconnect());
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

