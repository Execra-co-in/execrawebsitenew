export function initSoundToggle() {
  const SRC = '/audio/bensound-moonlightdrive.mp3';
  const VOLUME = 0.32;
  const FADE = 900;

  let audio = null;
  let fadeTimer = null;
  let playing = false;
  let sounding = false;
  const buttons = Array.from(document.querySelectorAll('[data-sound-toggle]'));
  if (!buttons.length) return () => {};

  if (typeof window !== 'undefined' && !window.miscSound) {
    window.miscSound = { sounding: false };
  }

  function announce() {
    window.miscSound = { sounding };
    window.dispatchEvent(new CustomEvent('soundchange', { detail: { sounding } }));
  }

  function paint() {
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      btn.setAttribute('aria-label', playing ? 'Pause ambient music' : 'Play ambient music');
      btn.classList.toggle('is-sounding', sounding);
    });
  }

  function getAudio() {
    if (audio) return audio;
    audio = document.createElement('audio');
    const marked = document.querySelector('[data-sound-toggle][data-src]');
    audio.src = marked ? marked.getAttribute('data-src') : SRC;
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    audio.addEventListener('playing', () => {
      sounding = true;
      paint();
      announce();
    });
    audio.addEventListener('pause', () => {
      sounding = false;
      paint();
      announce();
    });
    document.body.appendChild(audio);
    return audio;
  }

  function fadeTo(target, done) {
    const a = getAudio();
    const from = a.volume;
    const start = performance.now();
    clearInterval(fadeTimer);
    fadeTimer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / FADE);
      a.volume = from + (target - from) * t;
      if (t === 1) {
        clearInterval(fadeTimer);
        if (done) done();
      }
    }, 25);
  }

  function play() {
    playing = true;
    paint();
    const p = getAudio().play();
    if (p && p.catch) p.catch(() => { playing = false; paint(); });
    fadeTo(VOLUME);
  }

  function silence() {
    playing = false;
    paint();
    fadeTo(0, () => {
      if (audio && !playing) audio.pause();
    });
  }

  paint();
  const onClick = () => {
    if (playing) silence();
    else play();
  };
  buttons.forEach((btn) => btn.addEventListener('click', onClick));

  const onVis = () => {
    if (!playing || !audio) return;
    if (document.hidden) audio.pause();
    else audio.play().catch(() => {});
  };
  document.addEventListener('visibilitychange', onVis);

  return () => {
    clearInterval(fadeTimer);
    buttons.forEach((btn) => btn.removeEventListener('click', onClick));
    document.removeEventListener('visibilitychange', onVis);
    if (audio) {
      audio.pause();
      audio.remove();
      audio = null;
    }
    sounding = false;
    announce();
  };
}

