// KIMI'S: "Best seller" badge under the stock line (Aura, Berry, Vanilla musk)
(function () {
  'use strict';
  var BEST = { 'aura': 1, 'berry': 1, 'musk-vanilla': 1 };
  function label() { return document.documentElement.lang === 'ar' ? 'الأكثر مبيعا' : 'Best seller'; }
  function idOf(card) {
    var a = card.querySelector('a.card__link[href*="id="]');
    if (!a) return '';
    var m = /[?&]id=([^&#]+)/.exec(a.getAttribute('href'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function mk(ghost) {
    var d = document.createElement('div');
    d.className = 'bs' + (ghost ? ' bs--ghost' : '');
    if (ghost) d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<span></span>';
    d.firstChild.textContent = label();
    return d;
  }
  function run() {
    document.querySelectorAll('.product-card').forEach(function (card) {
      var st = card.querySelector('.card__stock');
      if (!st) return;
      var next = st.nextElementSibling;
      var on = !!BEST[idOf(card)];
      if (next && next.classList.contains('bs')) {
        next.firstChild.textContent = label();
        return;
      }
      st.insertAdjacentElement('afterend', mk(!on));
    });
    var root = document.getElementById('detail-root');
    if (root) {
      var pid = new URLSearchParams(location.search).get('id');
      var st2 = root.querySelector('.detail-info .card__stock');
      if (st2 && BEST[pid]) {
        var n2 = st2.nextElementSibling;
        if (n2 && n2.classList.contains('bs')) n2.firstChild.textContent = label();
        else st2.insertAdjacentElement('afterend', mk(false));
      }
    }
  }
  var t = null;
  function sched() { clearTimeout(t); t = setTimeout(run, 30); }
  new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['lang'] });
  run();
})();
