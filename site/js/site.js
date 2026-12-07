// Lychee website: the theme demo window, OS-aware download buttons, latest version from GitHub.
(() => {
  'use strict';
  const OWNER = 'MangoOnFork';
  const REPO = 'lychee';
  const DL = (file) => `https://github.com/${OWNER}/${REPO}/releases/latest/download/${file}`;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  if (window.fillIcons) fillIcons();

  // ---------------------------------------------------------------- the demo window: its tabs are the themes
  const fx = window.LycheeEffects ? LycheeEffects.start($('#win-fx'), {}) : null;
  const inkFor = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
    return lum > 0.45 ? '#1c0a0f' : '#ffffff';
  };

  function buildLights() {
    const box = $('#win-lights');
    const n = Math.max(6, Math.floor(box.clientWidth / 34));
    if (box.childElementCount === n) return;
    const cols = ['#ff4d5a', '#3ddc84', '#ffd25a', '#5ab0ff', '#ff8ad8'];
    box.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const b = document.createElement('b');
      b.style.setProperty('--c', cols[i % cols.length]);
      b.style.setProperty('--d', `${(i * 0.37) % 1.8}s`);
      box.append(b);
    }
  }

  function useTheme(id) {
    const th = LycheeThemes.resolve(id);
    LycheeThemes.applyPalette(th);
    const root = document.documentElement.style;
    root.setProperty('--accent', th.accent);
    root.setProperty('--ink', inkFor(th.accent));
    $('#win-wall').style.background = `${th.wallpaper}, ${th.palette.bg2}`;
    if (fx) fx.set({ type: th.effect, amount: 1 });
    $('#win-lights').hidden = !th.lights;
    if (th.lights) buildLights();
    $('#win-theme').textContent = id === 'auto' ? `Seasonal theme: ${th.name} right now` : `${th.name} theme`;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = th.palette.bg;
    for (const t of $$('.wtab')) t.setAttribute('aria-selected', String(t.dataset.id === id));
  }

  const tabsEl = $('#win-tabs');
  const season = LycheeThemes.resolve('auto');
  const all = LycheeThemes.list();
  // Lychee (the default) first, then Seasonal, then the rest
  const order = [all.find((t) => t.id === 'lychee'), { id: 'auto', name: 'Seasonal', accent: season.accent }, ...all.filter((t) => t.id !== 'lychee')];
  for (const t of order) {
    const b = document.createElement('button');
    b.className = 'wtab';
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.dataset.id = t.id;
    b.innerHTML = `<i style="background:${t.accent}"></i>${t.name}`;
    b.addEventListener('click', () => useTheme(t.id));
    tabsEl.append(b);
  }
  // arrow keys move between theme tabs
  tabsEl.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = $$('.wtab');
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    next.click();
    e.preventDefault();
  });
  window.addEventListener('resize', () => { if (!$('#win-lights').hidden) buildLights(); });
  useTheme('lychee');

  // ---------------------------------------------------------------- downloads
  const ua = navigator.userAgent;
  const os = /Mac|iPhone|iPad/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'win' : 'other';
  for (const a of $$('[data-file]')) a.href = DL(a.dataset.file);
  $('#releases-link').href = `https://github.com/${OWNER}/${REPO}/releases`;
  const hero = $('#hero-dl');
  if (os === 'win') {
    hero.href = DL('Lychee-Setup.exe');
    $('#hero-dl-text').textContent = 'Download for Windows';
    $('.dl[data-os="win"]').classList.add('recommended');
  } else if (os === 'mac') {
    hero.href = DL('Lychee-mac.dmg');
    $('#hero-dl-text').textContent = 'Download for Mac';
    $('.dl[data-os="mac"]').classList.add('recommended');
  }

  // latest version and date, straight from GitHub (fails quietly before the first release)
  fetch(`https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const v = String(rel.tag_name || '').replace(/^v/, '');
      if (!v) return;
      const when = rel.published_at ? new Date(rel.published_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : '';
      $('#dl-version').textContent = `Version ${v}${when ? `, released ${when}` : ''}. Lychee is free.`;
      $('#version-line').textContent = `Version ${v}, for Windows 10 and 11, and macOS 11 or newer. You don't need an account.`;
    })
    .catch(() => {});
})();
