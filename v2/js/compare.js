// KIMI'S v2 — compare two fragrances side by side
(function () {
  'use strict';


  const SILL_EN = { 'قوي': 'Strong', 'قوي جدًا': 'Very strong', 'متوسط': 'Moderate', 'هادئ': 'Soft', 'متوسط إلى قوي': 'Moderate to strong', 'هادئ قريب من الجلد': 'Intimate' };

  let PRODUCTS = [];
  let sel = [];

  const K = () => window.KIMIS;
  const en = () => K().lang === 'en';
  const t = (k) => K().t(k);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const prod = (id) => PRODUCTS.find(p => p.id === id);
  const nameOf = (p) => en() ? K().nameEn(p) : p.name_ar;
  function lon(p) {
    let v = p.kimis_longevity || '—';
    if (en()) v = v.replace(/ (ساعات|ساعة) فأكثر/, '+ hours').replace(/ ساعات| ساعة/g, ' hours');
    return v;
  }
  function sil(p) {
    const v = p.kimis_sillage || '—';
    return en() ? (SILL_EN[v] || v) : v;
  }

  /* ── Card compare links ── */
  function injectCard(card) {
    if (card.querySelector('.card-compare')) return;
    const addBtn = card.querySelector('[data-add]');
    const body = card.querySelector('.card__body');
    if (!addBtn || !body) return;
    const id = addBtn.dataset.add;
    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'card-compare';
    link.dataset.compare = id;
    body.appendChild(link);
    paintLink(link);
  }
  function paintLink(link) {
    const on = sel.includes(link.dataset.compare);
    link.classList.toggle('card-compare--on', on);
    link.textContent = on ? '✓ ' + t('cmp.added') : t('cmp.add');
  }
  function injectAll() {
    document.querySelectorAll('.product-card').forEach(injectCard);
  }

  /* ── Selection pill ── */
  function pill() {
    let el = document.getElementById('cmp-pill');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cmp-pill';
      el.className = 'cmp-pill';
      document.body.appendChild(el);
      el.addEventListener('click', (e) => {
        if (e.target.closest('.cmp-pill__clear')) { sel = []; update(); return; }
        if (e.target.closest('.cmp-pill__go') && sel.length === 2) openModal();
      });
    }
    return el;
  }
  function update() {
    document.querySelectorAll('.card-compare').forEach(paintLink);
    const el = pill();
    if (!sel.length) { el.classList.remove('cmp-pill--show'); return; }
    el.classList.add('cmp-pill--show');
    el.innerHTML =
      '<button type="button" class="cmp-pill__go' + (sel.length === 2 ? ' cmp-pill__go--ready' : '') + '">' +
        esc(t('cmp.view')) + ' (' + sel.length + '/2)' +
      '</button>' +
      '<button type="button" class="cmp-pill__clear" aria-label="Clear">✕</button>';
  }

  /* ── Modal ── */
  function row(label, a, b) {
    return '<tr><th>' + esc(label) + '</th><td>' + a + '</td><td>' + b + '</td></tr>';
  }
  function openModal() {
    const [pa, pb] = sel.map(prod);
    if (!pa || !pb) return;
    const head = (p) =>
      '<td class="cmp-prod">' +
        '<img src="../' + esc(p.image) + '" alt="' + esc(nameOf(p)) + '" loading="lazy"/>' +
        '<h3>' + esc(nameOf(p)) + '</h3>' +
      '</td>';
    const notes = (p, k) => esc((p[k] || []).map(n => en() ? K().tr(n) : n).join(en() ? ', ' : '، '));
    const html =
      '<div class="cmp-overlay" id="cmp-overlay"></div>' +
      '<div class="cmp-modal" role="dialog" aria-label="' + esc(t('cmp.title')) + '">' +
        '<div class="cart-head">' +
          '<h3>' + esc(t('cmp.title')) + '</h3>' +
          '<button class="cart-close" id="cmp-close" aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="co-scroll">' +
          '<table class="cmp-table">' +
            '<thead><tr><th></th>' + head(pa) + head(pb) + '</tr></thead>' +
            '<tbody>' +
              row(t('cmp.price'), esc(pa.price + ' ' + t('card.currency')), esc(pb.price + ' ' + t('card.currency'))) +
              row(t('card.longevity'), esc(lon(pa)), esc(lon(pb))) +
              row(t('card.sillage'), esc(sil(pa)), esc(sil(pb))) +
              row(t('notes.top'), notes(pa, 'notes_top'), notes(pb, 'notes_top')) +
              row(t('notes.mid'), notes(pa, 'notes_mid'), notes(pb, 'notes_mid')) +
              row(t('notes.base'), notes(pa, 'notes_base'), notes(pb, 'notes_base')) +
              row(t('cmp.inspired'), esc(en() ? pa.inspired_en : pa.inspired_ar), esc(en() ? pb.inspired_en : pb.inspired_ar)) +
            '</tbody>' +
          '</table>' +
          '<p class="cmp-note">' + esc(t('cmp.note')) + '</p>' +
        '</div>' +
      '</div>';
    let root = document.getElementById('cmp-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'cmp-root';
      document.body.appendChild(root);
    }
    root.innerHTML = html;
    document.body.classList.add('cart-open');
    document.getElementById('cmp-close').addEventListener('click', closeModal);
    document.getElementById('cmp-overlay').addEventListener('click', closeModal);
    const sheet = root.querySelector('.cmp-modal');
    let startY = null, dy = 0;
    sheet.addEventListener('touchstart', (e) => { startY = e.touches[0].clientY; dy = 0; sheet.style.transition = 'none'; }, { passive: true });
    sheet.addEventListener('touchmove', (e) => {
      if (startY === null) return;
      const canDrag = sheet.scrollTop <= 0;
      dy = canDrag ? Math.max(0, e.touches[0].clientY - startY) : 0;
      if (canDrag) sheet.style.transform = 'translateY(' + dy + 'px)';
    }, { passive: true });
    sheet.addEventListener('touchend', () => {
      sheet.style.transition = '';
      if (dy > 90) { closeModal(); } else { sheet.style.transform = ''; }
      startY = null; dy = 0;
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  function closeModal() {
    const root = document.getElementById('cmp-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('cart-open');
  }

  /* ── Events ── */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-compare]');
    if (!link) return;
    const id = link.dataset.compare;
    if (sel.includes(id)) sel = sel.filter(x => x !== id);
    else { if (sel.length === 2) sel.shift(); sel.push(id); }
    update();
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('#lang-toggle, .lang-toggle')) setTimeout(update, 400);
  });

  const mo = new MutationObserver(() => injectAll());
  mo.observe(document.body, { childList: true, subtree: true });

  fetch('../data/products.json?v=15')
    .then(r => r.json())
    .then(d => { PRODUCTS = Array.isArray(d) ? d : (d.products || []); injectAll(); })
    .catch(() => {});
})();
