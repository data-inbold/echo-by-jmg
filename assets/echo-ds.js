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
