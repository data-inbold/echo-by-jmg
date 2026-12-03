/* EchoByJMG design system: small behaviours for phones and tablets (under 1280px).
   - The header hides while you scroll down (after the first 120px, ignoring moves under 6px) and returns on any scroll up (rule 24).
   - Following a link in the menu closes it (rule 26). */
(function () {
  var mq = window.matchMedia('(max-width: 79.9375rem)');
  var root = document.documentElement;
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    if (!mq.matches) { delete root.dataset.nav; return; }
    var y = window.scrollY;
    if (Math.abs(y - lastY) < 6) return;
    if (y > lastY && y > 120) root.dataset.nav = 'hidden';
    else delete root.dataset.nav;
    lastY = y;
  }, { passive: true });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.mobile-menu a');
    if (!a) return;
    var menu = document.querySelector('.mobile-menu');
    var burger = document.querySelector('.burger[data-act="menu"]');
    if (menu) menu.hidden = true;
    if (burger) burger.setAttribute('aria-expanded', 'false');
  });
})();

/* Filters and sort as a bottom sheet below desktop (rule 26): opens from the bar's button, the page behind is locked,
   closes with ×, a tap outside or Escape. */
(function () {
  var scrim = null;
  function sheet() { return document.querySelector('.pl-main > .fl, .gl-grid-wrap > .fl'); }
  function open() {
    var fl = sheet(); if (!fl) return;
    if (!scrim) { scrim = document.createElement('div'); scrim.className = 'fl-scrim'; document.body.appendChild(scrim); scrim.addEventListener('click', close); }
    fl.classList.add('is-open'); scrim.classList.add('is-open');
    document.documentElement.classList.add('fl-lock');
    fl.setAttribute('role', 'dialog'); fl.setAttribute('aria-modal', 'true'); fl.setAttribute('tabindex', '-1'); fl.focus();
  }
  function close() {
    var fl = sheet(); if (!fl) return;
    fl.classList.remove('is-open'); if (scrim) scrim.classList.remove('is-open');
    document.documentElement.classList.remove('fl-lock');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-fl-open],[data-fl-close]');
    if (!t) return;
    if (t.hasAttribute('data-fl-open')) open(); else close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  /* the sheet only exists below desktop: leaving that width closes it */
  window.matchMedia('(min-width: 80rem)').addEventListener('change', function (m) { if (m.matches) close(); });
})();

/* Product page below desktop: only the first accordion starts open (rule 23), and the photo swipes one at a time (a swipe moves to the next or previous thumbnail). */
(function () {
  var below = window.matchMedia('(max-width: 79.9375rem)');
  function accordions() {
    if (!below.matches) return;
    var list = document.querySelectorAll('.pdp-accs details.acc');
    for (var i = 1; i < list.length; i++) list[i].removeAttribute('open');
  }
  if (document.readyState !== 'loading') accordions(); else document.addEventListener('DOMContentLoaded', accordions);

  var x0 = null, y0 = null;
  document.addEventListener('touchstart', function (e) {
    var g = e.target.closest && e.target.closest('.pdp-fg .gal-main');
    if (!g) { x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    var thumbs = [].slice.call(document.querySelectorAll('.pdp-fg .thumbs button'));
    if (thumbs.length < 2) return;
    var cur = thumbs.findIndex(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
    var next = cur + (dx < 0 ? 1 : -1);
    if (next < 0 || next >= thumbs.length) return;
    thumbs[next].click();
    thumbs[next].scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }, { passive: true });
})();
