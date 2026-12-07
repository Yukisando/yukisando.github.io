/*
 * Loads the homepage's playful scripts (easter eggs, drive mode, the arcade coin) once the page
 * has loaded and the browser is idle, so they stay off the first paint and off a phone's busy
 * start. They only hang listeners on the document, so arriving a moment later changes nothing
 * for a visitor. List them in data-load (space-separated, in order) on this script's tag.
 */
(function () {
  var script = document.currentScript;
  var urls = ((script && script.dataset.load) || '').split(/\s+/).filter(Boolean);
  if (!urls.length) return;

  function loadAll() {
    urls.forEach(function (src) {
      var el = document.createElement('script');
      el.src = src;
      el.async = false; // run in list order: drive.js needs car-physics.js
      document.body.appendChild(el);
    });
  }

  function whenIdle() {
    if ('requestIdleCallback' in window) requestIdleCallback(loadAll, { timeout: 2000 });
    else setTimeout(loadAll, 200);
  }

  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });
})();
