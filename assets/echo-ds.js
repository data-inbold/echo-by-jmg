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
    [].forEach.call(fl.querySelectorAll('details'), function (d) { d.open = true; });
    snap = staged(); committed = false;
    showCount();
    fl.classList.add('is-open'); scrim.classList.add('is-open');
    document.documentElement.classList.add('fl-lock');
    fl.setAttribute('role', 'dialog'); fl.setAttribute('aria-modal', 'true'); fl.setAttribute('tabindex', '-1'); fl.focus();
  }
  /* Staged filters: while the sheet is open, ticking a box or choosing a sort only changes the sheet. The page changes when
     "Show N products" is tapped; closing any other way puts the sheet back as it was. The pages give two hooks:
     window.echoPreview({ last }) = how many cards would show, window.echoApplyFilter({ last, sort }) = apply them. */
  var snap = null, committed = false;
  function isOpen() { var fl = sheet(); return !!(fl && fl.classList.contains('is-open')); }
  function lastBtn() { var fl = sheet(); return fl && fl.querySelector('[data-last]'); }
  function radios() { var fl = sheet(); return fl ? [].slice.call(fl.querySelectorAll('input[type="radio"]')) : []; }
  function staged() {
    var b = lastBtn(), r = radios().filter(function (x) { return x.checked; })[0];
    return { last: !!b && b.getAttribute('aria-pressed') === 'true', sort: r ? r.value : '' };
  }
  function setStaged(o) {
    var b = lastBtn(); if (b) b.setAttribute('aria-pressed', o.last ? 'true' : 'false');
    radios().forEach(function (x) { x.checked = (x.value === o.sort); });
    showCount();
  }
  /* the button's label: Show N products, N = the cards the staged filters would leave */
  function showCount() {
    var fl = sheet(); if (!fl) return;
    var b = fl.querySelector('[data-fl-show]'); if (!b) return;
    var n = 0;
    if (typeof window.echoPreview === 'function') n = window.echoPreview({ last: staged().last });
    else {
      var grid = document.querySelector('[data-shop-grid], [data-grid]');
      if (grid) [].forEach.call(grid.querySelectorAll('a.card'), function (c) { if (!c.hasAttribute('data-hidden') && !c.hidden && c.offsetParent !== null) n++; });
    }
    b.textContent = (b.getAttribute('data-tpl') || '__N__').split('__N__').join(String(n));
  }
  function close() {
    var fl = sheet(); if (!fl) return;
    if (!committed && snap && fl.classList.contains('is-open')) setStaged(snap);
    committed = false;
    fl.classList.remove('is-open'); if (scrim) scrim.classList.remove('is-open');
    document.documentElement.classList.remove('fl-lock');
  }
  /* in the sheet (capture phase, before the pages' own handlers): stage instead of applying */
  window.addEventListener('click', function (e) {
    if (!isOpen() || !e.target.closest) return;
    var fl = sheet();
    var apply = e.target.closest('[data-fl-show]');
    if (apply) {
      var st = staged(), sortChanged = snap && st.sort !== snap.sort;
      committed = true;
      var r = radios().filter(function (x) { return x.checked; })[0];
      if (sortChanged && r && r.hasAttribute('data-sort-radio')) {
        if (typeof window.echoApplyFilter === 'function') window.echoApplyFilter({ last: st.last });
        if (typeof window.echoSortTo === 'function') window.echoSortTo(r.value);
        else { var u = new URL(location.href); u.searchParams.set('sort_by', r.value); location.href = u.toString(); }
        return;
      }
      if (typeof window.echoApplyFilter === 'function') window.echoApplyFilter({ last: st.last, sort: st.sort });
      return;
    }
    if (!fl.contains(e.target)) return;
    var chip = e.target.closest('[data-chip-last]');
    var clear = e.target.closest('.fl-clear, [data-clear]');
    var chk = e.target.closest('[data-last], .fl-tag');
    if (chip || clear || chk) {
      e.preventDefault(); e.stopImmediatePropagation();
      var cur = staged(), first = radios()[0];
      if (chip) setStaged({ last: false, sort: cur.sort });
      else if (clear) setStaged({ last: false, sort: first ? first.value : cur.sort });
      else setStaged({ last: !cur.last, sort: cur.sort });
    }
  }, true);
  window.addEventListener('change', function (e) {
    if (!isOpen() || !e.target.closest || !e.target.closest('.fl')) return;
    if (e.target.matches && e.target.matches('input[type="radio"]')) { e.stopImmediatePropagation(); showCount(); }
  }, true);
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

/* Slider pager under every row that swipes (rule 16), below desktop: a round arrow, the count ("1/3"), a round arrow.
   A page is as many cards as fit in view; an arrow scrolls one page; the count follows the scroll; hidden when every card fits.
   The old arrows above the rows are hidden below 1280px (echo-ds.css). Rows: "Latest designs" style grids and the clips row. */
(function () {
  var mq = window.matchMedia('(max-width: 79.9375rem)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var L = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var R = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function setup(track, prevLabel, nextLabel) {
    if (!track || track.getAttribute('data-ds-pager')) return;
    track.setAttribute('data-ds-pager', '1');
    var nav = document.createElement('div');
    nav.className = 'ds-pager';
    nav.hidden = true;
    nav.innerHTML = '<button type="button" class="ds-arrow" data-p aria-label="' + prevLabel + '" disabled>' + L + '</button>' +
      '<p class="ds-count" aria-hidden="true"><span data-c>1</span><span class="tot">/</span><span class="tot" data-t>1</span></p>' +
      '<button type="button" class="ds-arrow" data-n aria-label="' + nextLabel + '">' + R + '</button>';
    track.parentNode.insertBefore(nav, track.nextSibling);
    var pv = nav.querySelector('[data-p]'), nx = nav.querySelector('[data-n]');
    var cur = nav.querySelector('[data-c]'), tot = nav.querySelector('[data-t]');
    function measure() {
      var cards = [].slice.call(track.children).filter(function (c) { return c.offsetWidth; });
      var cs = getComputedStyle(track), gap = parseFloat(cs.columnGap) || 0;
      var card = (cards[0] ? cards[0].offsetWidth : 0) + gap;
      var view = track.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + gap;
      var per = Math.max(1, Math.floor(view / (card || 1) + 0.01));
      var max = track.scrollWidth - track.clientWidth;
      return { step: per * card, max: max, pages: max > 1 ? Math.ceil(cards.length / per) : 1 };
    }
    function pageOf(m) { return track.scrollLeft >= m.max - 2 ? m.pages : Math.min(m.pages, Math.round(track.scrollLeft / m.step) + 1); }
    function upd() {
      var m = measure();
      nav.hidden = !mq.matches || m.pages < 2;
      cur.textContent = String(pageOf(m)); tot.textContent = String(m.pages);
      pv.disabled = track.scrollLeft <= 2; nx.disabled = track.scrollLeft >= m.max - 2;
    }
    function go(d) {
      var m = measure();
      track.scrollTo({ left: Math.max(0, Math.min(m.max, (pageOf(m) - 1 + d) * m.step)), behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    pv.addEventListener('click', function () { go(-1); });
    nx.addEventListener('click', function () { go(1); });
    var f = 0;
    track.addEventListener('scroll', function () { cancelAnimationFrame(f); f = requestAnimationFrame(upd); }, { passive: true });
    window.addEventListener('resize', upd);
    upd(); setTimeout(upd, 400);
  }
  function init() {
    [].forEach.call(document.querySelectorAll('[data-pg-track]'), function (t) {
      var sec = t.closest('section');
      var p = sec && sec.querySelector('[data-pg-prev]'), n = sec && sec.querySelector('[data-pg-next]');
      setup(t, p ? p.getAttribute('aria-label') : 'Previous', n ? n.getAttribute('aria-label') : 'Next');
    });
    [].forEach.call(document.querySelectorAll('section[id^="clips-"] [data-row]'), function (t) {
      var sec = t.closest('section');
      var p = sec.querySelector('[data-dir="-1"]'), n = sec.querySelector('[data-dir="1"]');
      setup(t, p ? p.getAttribute('aria-label') : 'Previous', n ? n.getAttribute('aria-label') : 'Next');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* The "Filters & sort" bar stays on screen while you scroll (under 1280px).
   CSS sticky can lose its place inside some phone browsers, so once the bar's own spot
   scrolls past the header the bar is pinned with position:fixed and a spacer keeps the page from jumping. */
(function () {
  var mq = window.matchMedia('(max-width: 79.9375rem)');
  var root = document.documentElement;
  function setup(bar) {
    var sp = document.createElement('div');
    sp.className = 'fl-bar-sp';
    sp.hidden = true;
    bar.parentNode.insertBefore(sp, bar);
    var pinned = false;
    function update() {
      var want = false;
      if (mq.matches) {
        var top = root.dataset.nav === 'hidden' ? 0 : 65;
        var ref = pinned ? sp : bar;
        want = ref.getBoundingClientRect().top <= top;
        if (want && bar.getBoundingClientRect().height === 0) want = false;
      }
      if (want === pinned) return;
      pinned = want;
      if (want) { sp.style.height = bar.offsetHeight + parseFloat(getComputedStyle(bar).marginBottom || 0) + 'px'; sp.hidden = false; }
      else sp.hidden = true;
      bar.classList.toggle('is-pinned', want);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
  function init() { [].forEach.call(document.querySelectorAll('.fl-bar'), setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
