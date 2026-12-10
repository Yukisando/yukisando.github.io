// Croft Serif (and Croft Sans) playground, built like the Cooldown one (/lab/cooldown/lab.js): the weight slider
// steps through the static cuts, size and letter-spacing ease, switches turn on italics and the
// Croft Serif SC small caps, and three preset buttons show what it was made for (invoices, mottos,
// letters). The "why" text lives in the project description, not here. ?lang=en for English.
//
// Smoothness: sliders, presets and the intro demo only set a *target*; one animation loop eases
// size and spacing toward it every frame and sleeps once everything has arrived.
(function () {
  const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;
  // Inside the project viewer (an iframe) the page is set tighter so it fits without scrolling.
  if (window.self !== window.top) document.documentElement.classList.add('is-embed');

  const T = {
    fr: {
      weight: 'Graisse', size: 'Taille', track: 'Interlettrage',
      sans: 'Sans', ital: 'Italique', smcp: 'Petites capitales', hint: 'Écrivez ici',
      sample: 'Croft Serif · ij: 12.50… !?',
      presets: {
        invoice: ['Facture', 'Total dû · CHF 12 450.00'],
        motto: ['Devise', 'At your service · Croft & Cie'],
        letter: ['Lettre', 'Cher Monsieur, · votre thé est servi.'],
        screen: ['Écran', '12 factures · CHF 21 907.00, tout est en ordre.']
      }
    },
    en: {
      weight: 'Weight', size: 'Size', track: 'Letter spacing',
      sans: 'Sans', ital: 'Italic', smcp: 'Small capitals', hint: 'Type here',
      sample: 'Croft Serif · ij: 12.50… !?',
      presets: {
        invoice: ['Invoice', 'Amount due · CHF 12,450.00'],
        motto: ['Motto', 'At your service · Croft & Co.'],
        letter: ['Letter', 'Dear Sir, · your tea is served.'],
        screen: ['Screen', '12 invoices · CHF 21,907.00, all in order.']
      }
    }
  }[lang];

  const WEIGHTS = [[400, 'Regular'], [500, 'Medium'], [600, 'SemiBold'], [700, 'Bold']];
  const EASED = ['size', 'track'];
  const DEFAULT = { wght: 0, size: 1, track: 0, sans: false, ital: false, smcp: false };
  const PRESETS = {
    invoice: { wght: 2, size: 1, track: 0, sans: false, ital: false, smcp: false },
    motto: { wght: 0, size: 0.85, track: 0.12, sans: false, ital: false, smcp: true },
    letter: { wght: 0, size: 1.05, track: 0, sans: false, ital: true, smcp: false },
    screen: { wght: 0, size: 0.9, track: 0, sans: true, ital: false, smcp: false }
  };

  const $ = id => document.getElementById(id);
  const sample = $('sample'), css = $('css'), wghtName = $('wghtName');
  const sliders = { wght: $('wght'), size: $('size'), track: $('track') };
  const sans = $('sans'), ital = $('ital'), smcp = $('smcp');

  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[el.dataset.t]; });
  sample.dataset.hint = T.hint;
  sample.setAttribute('aria-label', T.hint);

  const target = { size: DEFAULT.size, track: DEFAULT.track };
  const shown = { ...target };
  let weight = DEFAULT.wght;
  const EASE = 0.14;

  function render() {
    const [w, name] = WEIGHTS[weight];
    wghtName.textContent = name;
    sample.style.fontWeight = w;
    sample.style.fontStyle = ital.checked ? 'italic' : 'normal';
    // Croft Sans has no small caps: the switch rests while Sans is on.
    smcp.disabled = sans.checked;
    const sc = smcp.checked && !sans.checked;
    sample.classList.toggle('is-sans', sans.checked);
    sample.classList.toggle('is-sc', sc);
    sample.style.fontSize = `calc(var(--base) * ${shown.size.toFixed(3)})`;
    sample.style.letterSpacing = `${shown.track.toFixed(3)}em`;
    const family = sans.checked ? '"Croft Sans"' : sc ? '"Croft Serif SC"' : '"Croft Serif"';
    const track = Math.round(target.track * 100) / 100;
    css.textContent =
      `font-family: ${family};\nfont-weight: ${w};` +
      (ital.checked ? '\nfont-style: italic;' : '') +
      (track ? `\nletter-spacing: ${track}em;` : '');
  }

  let looping = false;
  let demoStep = null;
  function loop(now) {
    if (demoStep) demoStep(now);
    let moving = false;
    for (const a of EASED) {
      const gap = target[a] - shown[a];
      if (Math.abs(gap) > 0.0005) {
        shown[a] += gap * EASE;
        moving = true;
      } else {
        shown[a] = target[a];
      }
    }
    render();
    if (moving || demoStep) requestAnimationFrame(loop);
    else looping = false;
  }
  function wake() {
    if (looping) return;
    looping = true;
    requestAnimationFrame(loop);
  }

  function setTargets(values) {
    weight = values.wght;
    sliders.wght.value = values.wght;
    for (const a of EASED) {
      target[a] = values[a];
      sliders[a].value = values[a];
    }
    sans.checked = values.sans;
    ital.checked = values.ital;
    smcp.checked = values.smcp;
    wake();
  }

  function setSample(text) {
    sample.textContent = '';
    const [first, ...rest] = text.split(' · ');
    sample.append(first);
    if (rest.length) {
      const second = document.createElement('span');
      second.className = 'lab__pairs';
      second.textContent = rest.join(' · ');
      sample.append(document.createElement('br'), second);
    }
  }

  const buttons = {};
  const select = key => { for (const [k, b] of Object.entries(buttons)) b.setAttribute('aria-pressed', String(k === key)); };
  for (const key of Object.keys(PRESETS)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lab__preset';
    b.textContent = T.presets[key][0];
    b.addEventListener('click', () => {
      select(key);
      setTargets(PRESETS[key]);
      setSample(T.presets[key][1]);
    });
    $('presets').appendChild(b);
    buttons[key] = b;
  }

  sliders.wght.addEventListener('input', () => { select(null); weight = parseInt(sliders.wght.value, 10); render(); });
  for (const a of EASED) {
    sliders[a].addEventListener('input', () => {
      select(null);
      target[a] = parseFloat(sliders[a].value);
      wake();
    });
  }
  [sans, ital, smcp].forEach(c => c.addEventListener('change', () => { select(null); render(); }));

  setSample(T.sample);
  setTargets(DEFAULT);
  render();

  // Until the visitor touches anything, the type shows itself off, unhurried: the weight climbs
  // and falls a step at a time, the spacing breathes, and italics and small caps take turns. The
  // first touch, click or key brings everything back to Regular, so only what the visitor then
  // picks is on.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const start = performance.now();
  let lastFlip = 0;
  demoStep = now => {
    const t = (now - start) / 1000;
    const w = Math.round(1.5 - 1.5 * Math.cos(t * 0.5));
    if (w !== weight) { weight = w; sliders.wght.value = w; }
    target.track = 0.05 - 0.05 * Math.cos(t * 0.21);
    sliders.track.value = target.track;
    if (t - lastFlip > 4) {
      lastFlip = t;
      const step = Math.round(t / 4) % 5;
      ital.checked = step === 1;
      sans.checked = step === 2 || step === 3;
      smcp.checked = step === 4;
    }
  };
  function stop() {
    if (!demoStep) return;
    demoStep = null;
    select(null);
    setTargets(DEFAULT);
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(type =>
    addEventListener(type, stop, { once: true, passive: true, capture: true }));
  wake();
})();
