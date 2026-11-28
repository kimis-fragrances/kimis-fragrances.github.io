// KIMI'S Perfume Catalog — main.js
// Handles: smooth scroll nav, active link tracking, navbar hide/show on scroll

(function () {
  'use strict';

  /* ── Progressive enhancement: opt-in animations ── */
  document.documentElement.classList.add('js-anim');

  /* ── Navbar scroll behavior ── */
  const navbar = document.getElementById('navbar');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Add scrolled class for subtle style change after leaving top
    if (currentScrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;
  }, { passive: true });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollMid = window.scrollY + window.innerHeight / 3;

    sections.forEach((section) => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollMid >= top && scrollMid < bottom) {
        const id = section.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink(); // run once on load

  /* ── Scroll progress line (2px, top) ── */
  const progress = document.createElement('div');
  progress.id = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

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
        '<a class="menu-page__link" href="#hero">' + t('nav.home') + '</a>' +
        '<span class="menu-page__group">' + t('nav.men') + '</span>' +
        '<a class="menu-page__link menu-page__link--sub" href="#winter">' + t('nav.winter') + '</a>' +
        '<a class="menu-page__link menu-page__link--sub" href="#summer">' + t('nav.summer') + '</a>' +
        '<a class="menu-page__link" href="#women">' + t('nav.women') + '</a>' +
        '<a class="menu-page__link" href="#contact">' + t('nav.contact') + '</a>' +
      '</nav>';
  }
  function openMenuPage() {
    menuPage.innerHTML = menuHTML();
    menuPage.classList.add('menu-page--open');
    document.body.classList.add('cart-open');
    document.getElementById('menu-page-close').addEventListener('click', closeMenuPage);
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
      e.preventDefault();
      closeMenuPage();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenuPage(); });
  if (location.hash === '#menu') openMenuPage();
