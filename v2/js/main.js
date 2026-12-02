// KIMI'S Perfume Catalog — main.js
// Handles: smooth scroll nav, active link tracking, navbar hide/show on scroll

(function () {
  'use strict';

  /* ── Progressive enhancement: opt-in animations ── */
  document.documentElement.classList.add('js-anim');

  /* ── Scroll handling: one rAF-throttled listener for navbar, active link, progress ── */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let sectionTops = [];
  function cacheSectionTops() {
    sectionTops = Array.from(sections).map(sec => ({ id: sec.getAttribute('id'), top: sec.offsetTop, bottom: sec.offsetTop + sec.offsetHeight }));
  }
  cacheSectionTops();

  const progress = document.createElement('div');
  progress.id = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  let scrollTicking = false;
  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    const scrollMid = y + window.innerHeight / 3;
    let activeId = null;
    for (const s2 of sectionTops) {
      if (scrollMid >= s2.top && scrollMid < s2.bottom) { activeId = s2.id; break; }
    }
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + activeId));
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', () => { cacheSectionTops(); onScroll(); });
  onScroll(); // run once on load

  /* ── Men dropdown (tap-friendly for iPhone) ── */
  document.querySelectorAll('.nav-dropdown__toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const li = btn.closest('.nav-dropdown');
      const open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-dropdown.open').forEach((d) => {
      d.classList.remove('open');
      const t = d.querySelector('.nav-dropdown__toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  });

  /* ── Smooth scroll for nav links ── */
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          location.href = 'index.html' + href;
        }
      }
    });
  });

  /* ── Card entrance animation via IntersectionObserver ── */
  // Cards are rendered async by catalog.js; expose an observer hook it calls after render.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    window.KIMIS_observeCards = function () {
      document.querySelectorAll('.product-card:not(.visible), .section-header:not(.visible), .contact-card:not(.visible), .testi-card:not(.visible)').forEach((card) => observer.observe(card));
    };
  } else {
    window.KIMIS_observeCards = function () {
      document.querySelectorAll('.product-card, .section-header, .contact-card, .testi-card').forEach((card) => card.classList.add('visible'));
    };
  }
  window.KIMIS_observeCards();

  /* Musk size selector (single-select per group) */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.size-btn');
    if (!btn) return;
    btn.closest('.size-btns').querySelectorAll('.size-btn').forEach(b => b.classList.toggle('is-selected', b === btn));
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

})();

  /* ── Back to top ── */
  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(toTop);
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('to-top--show', window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Menu page (footer entry) ── */
  const menuPage = document.createElement('div');
  menuPage.className = 'menu-page';
  menuPage.id = 'menu-page';
  menuPage.setAttribute('role', 'dialog');
  menuPage.setAttribute('aria-label', 'Menu');
  document.body.appendChild(menuPage);

  function menuHTML() {
    const t = (k) => window.KIMIS.t(k);
    return '' +
      '<button type="button" class="menu-page__close" id="menu-page-close" aria-label="Close">✕</button>' +
      '<nav class="menu-page__nav">' +
        '<a class="menu-page__link" href="index.html" data-i18n="nav.home">' + t('nav.home') + '</a>' +
        '<span class="menu-page__group" data-i18n="nav.men">' + t('nav.men') + '</span>' +
        '<a class="menu-page__link menu-page__link--sub" href="collection.html?c=winter" data-i18n="nav.winter">' + t('nav.winter') + '</a>' +
        '<a class="menu-page__link menu-page__link--sub" href="collection.html?c=summer" data-i18n="nav.summer">' + t('nav.summer') + '</a>' +
        '<a class="menu-page__link" href="collection.html?c=women" data-i18n="nav.women">' + t('nav.women') + '</a>' +
        '<a class="menu-page__link" href="collection.html?c=unisex" data-i18n="nav.unisex">' + t('nav.unisex') + '</a>' +
        '<a class="menu-page__link" href="collection.html?c=musk" data-i18n="nav.musk">' + t('nav.musk') + '</a>' +
        '<a class="menu-page__link" href="#story" data-panel="story" data-i18n="story.title">' + t('story.title') + '</a>' +
        '<a class="menu-page__link" href="#tips" data-panel="tips" data-i18n="tips.title">' + t('tips.title') + '</a>' +
        '<a class="menu-page__link" href="contact.html" data-i18n="nav.contact">' + t('nav.contact') + '</a>' +
      '</nav>';
  }
  function openMenuPage() {
    menuPage.innerHTML = menuHTML();
    menuPage.classList.add('menu-page--open');
    document.body.classList.add('cart-open');
    document.getElementById('menu-page-close').addEventListener('click', closeMenuPage);
    menuPage.querySelectorAll('.menu-page__link').forEach(l => l.addEventListener('click', closeMenuPage));
  }
  function closeMenuPage() {
    menuPage.classList.remove('menu-page--open');
    document.body.classList.remove('cart-open');
    if (location.hash === '#menu') history.replaceState(null, '', location.pathname + location.search);
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('#menu-open')) { e.preventDefault(); openMenuPage(); return; }
    const link = e.target.closest('.menu-page__link');
    if (link) {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        closeMenuPage();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        else location.href = 'index.html' + href;
      } else {
        closeMenuPage();
      }
    }
  });
  /* Info panels (Our Story / Scent Tips): content lives in #info-src on index.html */
  const infoPage = document.createElement('div');
  infoPage.className = 'menu-page info-page';
  infoPage.setAttribute('role', 'dialog');
  document.body.appendChild(infoPage);
  function openInfo(id) {
    const src = document.querySelector('#info-src #' + id);
    if (!src) { location.href = 'index.html#' + id; return false; }
    const clone = src.cloneNode(true);
    clone.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = window.KIMIS.t(el.getAttribute('data-i18n')); });
    infoPage.innerHTML = '<button type="button" class="menu-page__close" id="info-close" aria-label="Close">✕</button><div class="info-page__body"></div>';
    infoPage.querySelector('.info-page__body').appendChild(clone);
    infoPage.classList.add('menu-page--open');
    document.body.classList.add('cart-open');
    document.getElementById('info-close').addEventListener('click', closeInfo);
    return true;
  }
  function closeInfo() {
    infoPage.classList.remove('menu-page--open');
    document.body.classList.remove('cart-open');
    if (/^#(story|tips)$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  }
  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-panel]');
    if (!l) return;
    e.preventDefault(); e.stopPropagation();
    closeMenuPage();
    openInfo(l.getAttribute('data-panel'));
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenuPage(); closeInfo(); } });
  if (/^#(story|tips)$/.test(location.hash)) setTimeout(() => openInfo(location.hash.slice(1)), 400);
  if (location.hash === '#menu') openMenuPage();

/* ── Nav dropdown: close after selection and when pointer/tap leaves ── */
(function () {
  var st = document.createElement('style');
  st.textContent = '.nav-dropdown.force-closed .nav-dropdown__menu{display:none !important}';
  document.head.appendChild(st);
  function closeDd(d) {
    d.classList.remove('open');
    d.classList.add('force-closed');
    var t = d.querySelector('.nav-dropdown__toggle');
    if (t) t.setAttribute('aria-expanded', 'false');
    if (document.activeElement && d.contains(document.activeElement)) document.activeElement.blur();
  }
  document.querySelectorAll('.nav-dropdown').forEach(function (d) {
    d.querySelectorAll('.nav-dropdown__menu a').forEach(function (a) {
      a.addEventListener('click', function () { closeDd(d); });
    });
    d.addEventListener('mouseleave', function () {
      d.classList.remove('force-closed');
      d.classList.remove('open');
      var t = d.querySelector('.nav-dropdown__toggle');
      if (t) { t.setAttribute('aria-expanded', 'false'); if (document.activeElement === t) t.blur(); }
    });
    d.querySelector('.nav-dropdown__toggle').addEventListener('mouseenter', function () { d.classList.remove('force-closed'); });
  });
  document.addEventListener('touchstart', function (e) {
    document.querySelectorAll('.nav-dropdown').forEach(function (d) {
      if (!d.contains(e.target)) closeDd(d);
    });
  }, { passive: true });
  document.addEventListener('scroll', function () {
    document.querySelectorAll('.nav-dropdown.open').forEach(closeDd);
  }, { passive: true });
})();
