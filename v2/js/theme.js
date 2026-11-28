// KIMI'S v2 — light / dark theme switch
// The saved choice lives in localStorage ('kimis-theme'); light is the default.
(function () {
  'use strict';

  var root = document.documentElement;

  function label(theme) {
    var ar = (root.getAttribute('lang') || 'en') === 'ar';
    if (theme === 'light') return ar ? 'الوضع الليلي' : 'Switch to dark mode';
    return ar ? 'الوضع الفاتح' : 'Switch to light mode';
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-label', label(theme));
  }

  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('#theme-toggle');
    if (!btn) return;
    e.preventDefault();
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next);
    try { localStorage.setItem('kimis-theme', next); } catch (err) {}
  });

  // keep the button label in the current language
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#lang-toggle')) {
      setTimeout(function () { apply(root.getAttribute('data-theme') || 'light'); }, 60);
    }
  });
})();
