import * as THREE from 'three';

const RADIUS = 6;
const CAMERA_Z = 19;
const CARD_W = 5.6;
const CARD_H = CARD_W / 1.6;
const STEP = 1.2;
const TILT = 0.2;
const LEAN_BACK = 0.1;
const TIP_BACK = 2;
const LEAN_SPEED = 0.02;
const FADE_FROM = 1.15;
const FADE_TO = 1.62;
const SEG_X = 64;

const VERT = /* glsl */ `
uniform float uAlong;
uniform float uSpan;
varying vec2 vUv;
varying float vEdge;
void main() {
  vUv = uv;
  vEdge = abs(uAlong + (uv.x - 0.5) * uSpan);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform float uAspect;
uniform float uRadius;
uniform float uHover;
uniform float uReady;
uniform vec2 uFade;
uniform float uCell;
uniform vec3 uDot;
varying vec2 vUv;
varying float vEdge;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float hash(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = roundedBox(p, vec2(uAspect, 1.0) * 0.5, uRadius);
  float aa = fwidth(d);
  float mask = 1.0 - smoothstep(-aa, aa, d);
  vec4 tex = texture2D(uTex, vUv);
  float cover = (1.0 - smoothstep(uFade.x, uFade.y, vEdge)) * uReady;
  vec2 cell = floor(gl_FragCoord.xy / uCell);
  vec2 f = fract(gl_FragCoord.xy / uCell) - 0.5;
  float v = cover * 1.5 - hash(cell) * 0.45;
  float side = v >= 1.0 ? 1.0 : (v > 0.0 ? mix(0.5, 1.0, v) : 0.0);
  float inDot = side > 0.0 ? step(max(abs(f.x), abs(f.y)), side * 0.5) : 0.0;
  vec3 col = v >= 1.0 ? tex.rgb : uDot;
  gl_FragColor = vec4(col, mask * inDot);
  #include <colorspace_fragment>
  float sheen = smoothstep(0.55, 0.0, abs(vUv.x - vUv.y * 0.35 - 0.45)) * 0.09;
  float rim = 1.0 - smoothstep(0.0, 0.012, -d);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.9, rim * 0.5) + sheen;
  if (gl_FragColor.a < 0.002) discard;
}`;

function screenGeometry() {
  const span = CARD_W / RADIUS;
  const g = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= SEG_X; i++) {
    const u = i / SEG_X;
    const a = (u - 0.5) * span;
    const x = RADIUS * Math.sin(a);
    const z = RADIUS * Math.cos(a) - RADIUS;
    pos.push(x, -CARD_H / 2, z, x, CARD_H / 2, z);
    uv.push(u, 0, u, 1);
  }
  for (let i = 0; i < SEG_X; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function slotTexture(lines) {
  const c = document.createElement('canvas');
  c.width = 1600;
  c.height = 1000;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, c.width, c.height);
  x.setLineDash([18, 14]);
  x.lineWidth = 4;
  x.strokeStyle = '#5d3377';
  x.strokeRect(40, 40, c.width - 80, c.height - 80);
  x.setLineDash([]);
  x.fillStyle = '#8f54ad';
  x.beginPath();
  x.arc(c.width / 2, 360, 70, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = '#fff';
  x.lineWidth = 9;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(c.width / 2 - 28, 360);
  x.lineTo(c.width / 2 + 28, 360);
  x.moveTo(c.width / 2, 332);
  x.lineTo(c.width / 2, 388);
  x.stroke();
  x.textAlign = 'center';
  x.font = '500 104px "Overused Grotesk", Helvetica, Arial, sans-serif';
  x.fillStyle = '#111111';
  x.fillText(lines[0], c.width / 2, 600);
  x.fillStyle = '#686868';
  x.fillText(lines[1], c.width / 2, 710);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function webglOk() {
  return 'WebGL2RenderingContext' in window || 'WebGLRenderingContext' in window;
}

export function initWorkOrbit({ onNavigate } = {}) {
  const section = document.querySelector('[data-orbit]');
  if (!section) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !webglOk()) return () => {};

  section.classList.add('is-orbit');
  let disposed = false;
  let cleanupInner = () => {};

  const init = () => {
    if (disposed) return;
    const stage = section.querySelector('.work-orbit__stage');
    const canvas = section.querySelector('.work-orbit__canvas');
    const links = Array.from(section.querySelectorAll('.work-grid .work'));
    const items = links.map((a) => ({
      href: a.getAttribute('href') || null,
      img: a.querySelector('img') ? a.querySelector('img').getAttribute('src') : null,
      title: a.querySelector('.work__title').textContent.trim(),
      tag: a.querySelector('.work__tag').textContent.trim(),
      slot: a.classList.contains('work--slot'),
    }));
    if (!items.length || !stage || !canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      section.classList.remove('is-orbit');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, CAMERA_Z);
    const bottle = new THREE.Group();
    bottle.rotation.order = 'ZXY';
    bottle.rotation.z = -TILT;
    bottle.rotation.x = LEAN_BACK;
    scene.add(bottle);
    bottle.updateMatrixWorld();

    let lean = 0;
    const yAxis = new THREE.Vector3(0, 1, 0);
    const qUpright = new THREE.Quaternion();
    const qTipped = new THREE.Quaternion();
    const qForward = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, TILT, 'ZXY'));
    const qBack = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, -TILT * TIP_BACK, 'ZXY'));

    const geometry = screenGeometry();
    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = [];
    const meshes = items.map((item, i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        extensions: { derivatives: true },
        uniforms: {
          uTex: { value: null },
          uAspect: { value: CARD_W / CARD_H },
          uRadius: { value: 0.045 },
          uHover: { value: 0 },
          uReady: { value: 0 },
          uFade: { value: new THREE.Vector2(FADE_FROM, FADE_TO) },
          uAlong: { value: 0 },
          uSpan: { value: CARD_W / RADIUS },
          uCell: { value: ((window.miscDots && window.miscDots.GAP) || 4) * renderer.getPixelRatio() },
          uDot: { value: new THREE.Color(window.miscDots ? window.miscDots.color(canvas) : '#8f54ad') },
        },
      });
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.userData = { index: i, hover: 0, ready: 0 };
      scene.add(mesh);
      const done = (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        textures.push(tex);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        mat.uniforms.uTex.value = tex;
        mesh.userData.loaded = true;
        wake();
      };
      if (item.slot) {
        const lines = ['Your project.', 'Could be next.'];
        (document.fonts && document.fonts.load
          ? document.fonts.load('500 104px "Overused Grotesk"')
          : Promise.resolve()
        ).then(
          () => done(slotTexture(lines)),
          () => done(slotTexture(lines))
        );
      } else {
        loader.load(item.img, done);
      }
      return mesh;
    });

    const elIndex = section.querySelector('[data-orbit-index]');
    const elTotal = section.querySelector('[data-orbit-total]');
    const elTitle = section.querySelector('[data-orbit-title]');
    const elTag = section.querySelector('[data-orbit-tag]');
    const elLink = section.querySelector('[data-orbit-link]');
    const cursor = section.querySelector('.work-orbit__cursor');
    const pad = (n) => String(n).padStart(2, '0');
    if (elTotal) elTotal.textContent = pad(items.length);

    const span = (items.length - 1) * STEP;
    const lead = CARD_W / RADIUS / 2 + FADE_TO + 0.05;
    let scrollRot = -lead;
    let drag = 0;
    let dragTarget = 0;
    let rot = -lead;
    let current = -1;
    let running = false;
    let rafId = 0;
    let visible = false;
    const pointer = new THREE.Vector2(-9, -9);
    let hovered = null;

    const readScroll = () => {
      const r = section.getBoundingClientRect();
      const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
      const total = r.height - padTop - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -(r.top + padTop) / total)) : 0;
      scrollRot = -lead + p * (span + lead * 2);
    };

    const resize = () => {
      if (disposed) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = camera.aspect < 1 ? 58 : 32;
      camera.updateProjectionMatrix();
      wake();
    };

    const nearest = (angle) => Math.min(items.length - 1, Math.max(0, Math.round(angle / STEP)));

    const setCaption = (i) => {
      if (i === current) return;
      current = i;
      const item = items[i];
      if (elIndex) elIndex.textContent = pad(i + 1);
      if (elTitle) elTitle.textContent = item.title;
      if (elTag) elTag.textContent = item.tag;
      if (elLink) {
        if (item.href) {
          elLink.style.display = '';
          elLink.setAttribute('href', item.href);
          elLink.querySelectorAll('.btn__label').forEach((l) => {
            l.textContent = item.slot ? 'Start a project' : 'View case study';
          });
        } else {
          elLink.style.display = 'none';
        }
      }
      section.style.setProperty('--orbit-pulse', String(Math.random()));
      section.classList.remove('is-switch');
      void section.offsetWidth;
      section.classList.add('is-switch');
    };

    const raycaster = new THREE.Raycaster();
    const pick = () => {
      if (pointer.x < -2) return null;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshes, false);
      for (const h of hits) {
        const u = h.object.material.uniforms;
        const a = Math.abs(u.uAlong.value + (h.uv.x - 0.5) * u.uSpan.value);
        if (a < FADE_FROM) return h.object;
      }
      return null;
    };

    const frame = () => {
      if (!running || disposed) return;
      readScroll();
      drag += (dragTarget - drag) * 0.12;
      const goal = scrollRot + drag;
      const before = rot;
      rot += (goal - rot) * 0.14;
      const want = Math.max(-1, Math.min(1, (rot - before) / LEAN_SPEED));
      lean += (want - lean) * (Math.abs(want) > Math.abs(lean) ? 0.12 : 0.045);
      if (Math.abs(lean) < 0.0005 && want === 0) lean = 0;

      meshes.forEach((m, i) => {
        const along = i * STEP - rot;
        m.position
          .set(RADIUS * Math.sin(along), 0, RADIUS * Math.cos(along))
          .applyQuaternion(bottle.quaternion);
        qUpright.setFromAxisAngle(yAxis, along);
        qTipped.copy(lean < 0 ? qBack : qForward).multiply(qUpright);
        m.quaternion.copy(qUpright).slerp(qTipped, Math.abs(lean));
        m.material.uniforms.uAlong.value = along;
        m.renderOrder = Math.round(Math.cos(along) * 100);
        const u = m.material.uniforms;
        const isHover = m === hovered;
        m.userData.hover += ((isHover ? 1 : 0) - m.userData.hover) * 0.15;
        u.uHover.value = m.userData.hover;
        const s = 1 + m.userData.hover * 0.035;
        m.scale.set(s, s, s);
        if (m.userData.loaded) m.userData.ready += (1 - m.userData.ready) * 0.06;
        u.uReady.value = m.userData.ready;
      });

      setCaption(nearest(rot));
      section.classList.toggle('is-empty', Math.abs(rot - nearest(rot) * STEP) > STEP * 0.75);
      hovered = dragging ? null : pick();
      const canOpen = !!(hovered && items[hovered.userData.index].href);
      stage.classList.toggle('is-pointing', canOpen);
      if (cursor) cursor.classList.toggle('is-on', canOpen);

      renderer.render(scene, camera);

      const settled =
        Math.abs(goal - rot) < 0.0005 &&
        Math.abs(dragTarget - drag) < 0.0005 &&
        Math.abs(lean) < 0.001 &&
        meshes.every(
          (m) =>
            (!m.userData.loaded || m.userData.ready > 0.995) &&
            Math.abs(m.userData.hover - (m === hovered ? 1 : 0)) < 0.005
        ) &&
        meshes.every((m) => m.userData.loaded);
      if (settled || !visible) {
        running = false;
        return;
      }
      rafId = requestAnimationFrame(frame);
    };

    function wake() {
      if (disposed || running || !visible) return;
      running = true;
      rafId = requestAnimationFrame(frame);
    }

    const stageIo = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) wake();
      },
      { rootMargin: '10% 0px' }
    );
    stageIo.observe(stage);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', resize);
    resize();

    let dragging = false;
    let startX = 0;
    let lastX = 0;
    let moved = 0;
    let vel = 0;
    let lastT = 0;
    const toNdc = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      if (cursor) cursor.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
    };
    const settleTo = (to) => {
      const r = section.getBoundingClientRect();
      const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
      const total = r.height - padTop - window.innerHeight;
      const into = -(r.top + padTop);
      if (total <= 0 || into < -1 || into > total + 1) {
        dragTarget += to - (scrollRot + dragTarget);
        wake();
        return;
      }
      const p = Math.min(1, Math.max(0, (to + lead) / (span + lead * 2)));
      const y = window.scrollY + (p * total - into);
      const goalNow = scrollRot + drag;
      if (window.miscLenis) window.miscLenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
      readScroll();
      drag = goalNow - scrollRot;
      dragTarget = 0;
      wake();
    };
    const snap = () => {
      settleTo(nearest(scrollRot + dragTarget) * STEP);
    };

    const onDown = (e) => {
      dragging = true;
      startX = lastX = e.clientX;
      moved = 0;
      vel = 0;
      lastT = performance.now();
      canvas.setPointerCapture(e.pointerId);
      stage.classList.add('is-dragging');
      wake();
    };
    const onMove = (e) => {
      toNdc(e);
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        moved = Math.max(moved, Math.abs(e.clientX - startX));
        const k = (STEP * 1.5) / stage.clientWidth;
        dragTarget -= dx * k;
        const now = performance.now();
        vel = ((-dx * k) / Math.max(1, now - lastT)) * 16;
        lastT = now;
      }
      wake();
    };
    const release = (e) => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (err) {}
      if (moved < 6) {
        const hit = pick();
        if (hit) {
          const href = items[hit.userData.index].href;
          if (href) {
            if (href.startsWith('#')) {
              const target = document.getElementById(href.slice(1));
              if (target) {
                if (window.miscLenis) window.miscLenis.scrollTo(target, { offset: 0 });
                else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            } else if (onNavigate) {
              onNavigate(href);
            } else {
              window.location.href = href;
            }
            return;
          }
        }
      }
      if (performance.now() - lastT < 90) dragTarget += vel * 10;
      snap();
      wake();
    };
    const onLeave = () => {
      pointer.set(-9, -9);
      wake();
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerleave', onLeave);

    const step = (dir) => {
      const to = Math.min(items.length - 1, Math.max(0, nearest(scrollRot + dragTarget) + dir));
      settleTo(to * STEP);
    };
    const stepBtns = Array.from(section.querySelectorAll('[data-orbit-step]'));
    const stepHandlers = stepBtns.map((b) => {
      const fn = () => step(Number(b.getAttribute('data-orbit-step')));
      b.addEventListener('click', fn);
      return [b, fn];
    });
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    };
    stage.addEventListener('keydown', onKeyDown);

    setCaption(0);

    cleanupInner = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      stageIo.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', release);
      canvas.removeEventListener('pointercancel', release);
      canvas.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('keydown', onKeyDown);
      stepHandlers.forEach(([b, fn]) => b.removeEventListener('click', fn));
      geometry.dispose();
      meshes.forEach((m) => m.material.dispose());
      textures.forEach((t) => t.dispose());
      try { renderer.forceContextLoss(); } catch (e) {}
      renderer.dispose();
    };
  };

  const near = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      near.disconnect();
      init();
    },
    { rootMargin: '120% 0px' }
  );
  near.observe(section);

  return () => {
    disposed = true;
    near.disconnect();
    cleanupInner();
    section.classList.remove('is-orbit');
  };
}

