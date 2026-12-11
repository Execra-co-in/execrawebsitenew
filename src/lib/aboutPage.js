import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA } from './aboutData';
import './aboutGlobe';

gsap.registerPlugin(ScrollTrigger);

export function initAboutPage() {
  const D = ABOUT_DATA;
  const cleanups = [];
  const q = (sel) => document.querySelector(sel);

  const PLACEHOLDER = /^\s*(TODO|Vul aan)\b/i;
  function copy(node, value) {
    if (!node) return node;
    node.textContent = '';
    const v = typeof value === 'string' || value == null ? { body: value } : value;
    const body = (v.body || '').trim();
    const todo = (v.todo || '').trim();
    if (body) {
      if (PLACEHOLDER.test(body)) node.appendChild(document.createElement('em')).className = 'ab__todo', node.lastChild.textContent = body;
      else node.appendChild(document.createTextNode(body));
    }
    if (todo) {
      const em = document.createElement('em');
      em.className = 'ab__todo';
      em.textContent = todo;
      node.appendChild(em);
    }
    return node;
  }

  const intro = /(^|[?&])intro(=|&|$)/.test(window.location.search);
  document.querySelectorAll('[data-intro-only]').forEach((s) => {
    if (intro) s.removeAttribute('hidden');
    else s.remove();
  });

  document.querySelectorAll('[data-num]').forEach((n, i) => {
    n.textContent = String(i + 1).padStart(2, '0');
  });

  // Navigation section - populate and update nav links based on scroll
  const nav = q('[data-abnav]');
  const sections = [...document.querySelectorAll('[data-chapter]')];
  if (nav && sections.length) {
    nav.innerHTML = '';
    sections.forEach((sec, i) => {
      if (!sec.id) sec.id = 'ab-section-' + i;
      const a = document.createElement('a');
      a.className = 'abnav__link';
      a.href = '#' + sec.id;
      const label = document.createElement('span');
      label.className = 'abnav__label';
      label.textContent = sec.dataset.label || sec.id;
      const tick = document.createElement('span');
      tick.className = 'abnav__tick';
      a.appendChild(label);
      a.appendChild(tick);
      const li = document.createElement('li');
      li.appendChild(a);
      nav.appendChild(li);
      sec._navLink = a;
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              sections.forEach((s) => s._navLink?.classList.toggle('is-on', s === e.target));
            }
          });
        },
        { rootMargin: '-50% 0px -50% 0px' }
      );
      sections.forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());
    }
  }

  // React renders the copy content directly, so just update text for intro mode
  document.querySelectorAll('[data-copy]').forEach((node) => {
    if ((D.copy || {})[node.dataset.copy]) {
      // Don't clear content - just update if needed for intro mode
      const intro = /(^|[?&])intro(=|&|$)/.test(window.location.search);
      if (!intro && node.closest('[data-intro-only]')) {
        node.remove();
      }
    }
  });

  const road = q('[data-road]');
  if (road) {
    // React renders the roadmap content directly - just add data-reveal attribute
    road.querySelectorAll(':scope > *').forEach((item, i) => {
      item.setAttribute('data-reveal', '');
      item.style.setProperty('--d', String(i % 3));
    });
  }

  const panels = D.switchPanels || {};
  ['it', 'cmd'].forEach((side) => {
    const host = q('[data-panel="' + side + '"]');
    const c = panels[side];
    if (!host || !c) return;
    // React renders the panel content - no need to populate from JS data
    // Just ensure the heading has correct formatting if needed
    const heading = host.querySelector('.abs__heading');
    if (heading && c.heading) {
      heading.textContent = c.heading;
    }
  });

  // Switch toggle (IT/CMD)
  const toggle = q('.abs__toggle');
  if (toggle) {
    const set = (on) => {
      toggle.setAttribute('aria-checked', on ? 'true' : 'false');
      document.querySelectorAll('[data-side]').forEach((n) => {
        n.classList.toggle('is-on', (n.dataset.side === 'cmd') === on);
      });
    };
    const onToggle = () => set(toggle.getAttribute('aria-checked') !== 'true');
    toggle.addEventListener('click', onToggle);
    set(false);
    cleanups.push(() => toggle.removeEventListener('click', onToggle));
  }

  // Goals section - data-reveal is set on each item in React JSX

  // Hobby tiles with focus/illustration interactions
  const hobby = q('[data-hobby]');
  if (hobby && D.hobbies) {
    const tiles = hobby.querySelectorAll(':scope > *');
    tiles.forEach((tile, i) => {
      tile.setAttribute('data-reveal', '');
      tile.style.setProperty('--d', String(i));

      // Set up focus interactions
      const art = tile.querySelector('.hobby__art');
      if (art) {
        const hobbyData = D.hobbies[i];
        if (hobbyData && hobbyData.art) {
          art.setAttribute('data-art', hobbyData.art);
          art.classList.add('focus-' + hobbyData.art);
        }
      }

      // Click handler for hobby tile
      const onFocusClick = (e) => {
        const focusType = e.currentTarget.dataset.focus;
        if (!focusType) return;

        // Remove focus class from all tiles
        tiles.forEach(t => t.classList.remove('is-focused'));

        // Add focus class to clicked tile
        e.currentTarget.classList.add('is-focused');

        // Update the focus point visualization
        const focusPoint = q('[data-focus-point]');
        if (focusPoint) {
          focusPoint.className = `focus-point focus-${focusType}`;
        }
      };

      tile.addEventListener('click', onFocusClick);
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFocusClick(e);
        }
      });

      cleanups.push(() => {
        tile.removeEventListener('click', onFocusClick);
        tile.removeEventListener('keydown', onFocusClick);
      });
    });
  }

  // AirPods play/pause functionality
  const airpodsSection = q('[data-apods]');
  if (airpodsSection) {
    const playBtn = q('[data-play]');
    const statusEl = q('[data-status]');

    if (playBtn && statusEl) {
      let isPlaying = false;
      let audio = null;

      const updateStatus = () => {
        statusEl.textContent = isPlaying ? 'Playing...' : 'Loading audio…';
        playBtn.setAttribute('aria-pressed', isPlaying);
        playBtn.classList.toggle('is-playing', isPlaying);
      };

      const onPlayClick = () => {
        isPlaying = !isPlaying;
        updateStatus();

        if (isPlaying) {
          statusEl.textContent = 'Playing...';
          // Create audio element if not exists and start playing
          if (!audio) {
            audio = new Audio('/audio/airpods.mp3');
            audio.loop = true;
          }
          audio.play().catch(() => {
            statusEl.textContent = 'Audio unavailable';
          });
        } else {
          statusEl.textContent = 'Paused';
          if (audio) {
            audio.pause();
          }
        }
      };

      playBtn.addEventListener('click', onPlayClick);
      updateStatus();

      cleanups.push(() => {
        playBtn.removeEventListener('click', onPlayClick);
        if (audio) {
          audio.pause();
          audio = null;
        }
      });
    }
  }

  const GURGAON = { lon: 77.0266, lat: 28.4595 };
  if (window.DotGlobe && window.GLOBE_DATA) {
    const home = q('[data-globe="home"]');
    if (home) {
      const g = window.DotGlobe.create(home, {
        lon: GURGAON.lon + 170,
        lat: -12,
        marker: GURGAON,
        fill: 0.4,
      });
      if (g) {
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let tween = null;
        if (still) {
          g.stopSpin();
          g.rotation.lon = GURGAON.lon;
          g.rotation.lat = GURGAON.lat;
          g.redraw();
        } else if ('IntersectionObserver' in window) {
          const io = new IntersectionObserver(
            (entries) => {
              if (!entries[0].isIntersecting) return;
              io.disconnect();
              g.stopSpin();
              tween = gsap.to(g.rotation, {
                lon: GURGAON.lon,
                lat: GURGAON.lat,
                duration: 2.6,
                ease: 'power3.inOut',
                onUpdate: g.redraw,
              });
            },
            { threshold: 0.5 }
          );
          io.observe(home);
          cleanups.push(() => {
            io.disconnect();
            if (tween) tween.kill();
          });
        }
      }
    }
  }

  const t = setTimeout(() => ScrollTrigger.refresh(), 100);
  cleanups.push(() => clearTimeout(t));

  return () => {
    cleanups.forEach((fn) => fn());
  };
}