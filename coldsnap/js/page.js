/**
 * ColdSnap - wiring for the static project pages (/projets/, /en/projects/).
 * The homepage uses js/coldsnap.js instead; this keeps only the nav and the footer year.
 */
(function () {
  const nav = document.querySelector('.cs-nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  if (!nav || !toggle || !links) return;

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = open => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
})();

// Copy buttons (links with `copy` in data/projects.js): copy the text, then say what to do with it.
// Same code in js/coldsnap.js and js/page.js.
document.addEventListener('click', async e => {
  const btn = e.target.closest && e.target.closest('[data-copy]');
  if (!btn) return;
  const text = btn.getAttribute('data-copy');
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    ta.remove();
  }
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = ok ? (btn.getAttribute('data-copied') || text) : text;
  el.classList.add('is-visible');
  clearTimeout(el._copyTimer);
  el._copyTimer = setTimeout(() => el.classList.remove('is-visible'), 6000);
});
