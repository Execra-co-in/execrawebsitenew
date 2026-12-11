export function initServices() {
  const cleanups = [];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const paras = Array.from(document.querySelectorAll('.fill-text'));
  if (paras.length) {
    if (reduced) {
      paras.forEach((p) => p.style.setProperty('--p', '1'));
    } else {
      let ticking = false;
      const update = () => {
        ticking = false;
        const vh = window.innerHeight;
        paras.forEach((p) => {
          const r = p.getBoundingClientRect();
          const start = vh * 0.85;
          const end = vh * 0.55;
          const t = (start - r.top) / (start - end + r.height);
          p.style.setProperty('--p', Math.min(1, Math.max(0, t)).toFixed(3));
        });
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
  }

  const hero = document.querySelector('.page-hero');
  const tile = hero && hero.querySelector('.page-hero__art .icon-tile');
  if (tile && !tile.closest('.icon-3d')) {
    const obj = document.createElement('div');
    obj.className = 'icon-3d';
    tile.before(obj);
    const DEPTH = 12;
    for (let i = DEPTH; i >= 1; i--) {
      const slice = document.createElement('span');
      slice.className = 'icon-3d__slice';
      slice.style.setProperty('--i', i);
      obj.appendChild(slice);
    }
    obj.appendChild(tile);
    tile.classList.add('icon-3d__face');
    const glare = document.createElement('span');
    glare.className = 'icon-3d__glare';
    tile.appendChild(glare);
    const svg = tile.querySelector('svg');
    let glyph = null;
    if (svg) {
      glyph = document.createElement('div');
      glyph.className = 'icon-3d__glyph';
      glyph.appendChild(svg);
      obj.appendChild(glyph);
    }

    // Store original parent for restoration
    const originalParent = tile.parentElement;
    const originalNextSibling = tile.nextSibling;

    if (!reduced) {
      const MAX_X = 16;
      const MAX_Y = 22;
      const target = { x: 0, y: 0, gx: 30, gy: 20 };
      const cur = { x: 0, y: 0, gx: 30, gy: 20 };
      let raf = 0;
      let disposed = false;

      const frame = () => {
        raf = 0;
        if (disposed) return;
        let moving = false;
        for (const k of ['x', 'y', 'gx', 'gy']) {
          const d = target[k] - cur[k];
          cur[k] += d * 0.09;
          if (Math.abs(d) > 0.02) moving = true;
        }
        obj.style.setProperty('--rx', `${cur.x.toFixed(2)}deg`);
        obj.style.setProperty('--ry', `${cur.y.toFixed(2)}deg`);
        obj.style.setProperty('--gx', `${cur.gx.toFixed(1)}%`);
        obj.style.setProperty('--gy', `${cur.gy.toFixed(1)}%`);
        obj.style.setProperty('--sx', `${(-cur.y * 0.9).toFixed(1)}px`);
        obj.style.setProperty('--sy', `${(16 + cur.x * 0.9).toFixed(1)}px`);
        if (moving) raf = requestAnimationFrame(frame);
      };
      const wake = () => {
        if (!raf && !disposed) raf = requestAnimationFrame(frame);
      };

      const onMove = (e) => {
        if (e.pointerType === 'touch') return;
        const r = obj.getBoundingClientRect();
        const h = hero.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (h.width / 2)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (h.height / 2)));
        target.y = nx * MAX_Y;
        target.x = -ny * MAX_X;
        target.gx = 50 + nx * 45;
        target.gy = 50 + ny * 45;
        wake();
      };
      const onLeave = () => {
        target.x = 0;
        target.y = 0;
        target.gx = 30;
        target.gy = 20;
        wake();
      };

      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        disposed = true;
        if (raf) cancelAnimationFrame(raf);
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerleave', onLeave);
      });
    }

    // Cleanup: restore original DOM structure
    cleanups.push(() => {
      // Restore tile to original position
      if (originalParent && tile.parentElement !== originalParent) {
        // Remove any added classes
        tile.classList.remove('icon-3d__face');
        // Remove added children
        const glareEl = tile.querySelector('.icon-3d__glare');
        if (glareEl) glareEl.remove();
        // Move tile back
        if (originalNextSibling) {
          originalParent.insertBefore(tile, originalNextSibling);
        } else {
          originalParent.appendChild(tile);
        }
      }
      // Remove the icon-3d wrapper
      if (obj.parentElement) {
        obj.remove();
      }
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

