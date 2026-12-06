// KIMI'S v2 — dedicated product page (bilingual, no compare content)
(function () {
  'use strict';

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

  const WA_NUMBER = '201099552221';
  const WA_ICON = '<svg class="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 00-5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  const SILL_EN = { 'قوي': 'Strong', 'قوي جدًا': 'Very strong', 'متوسط': 'Moderate', 'هادئ': 'Soft', 'متوسط إلى قوي': 'Moderate to strong', 'هادئ قريب من الجلد': 'Intimate' };

  let PRODUCT = null;
  let ALL_PRODUCTS = [];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function perfLine(p, K, en) {
    if (!p.kimis_sillage && !p.kimis_longevity) return '';
    const sil = en ? (SILL_EN[p.kimis_sillage] || p.kimis_sillage) : (p.kimis_sillage || '');
    let lon = p.kimis_longevity || '';
    if (en) lon = lon.replace(/ (ساعات|ساعة) فأكثر/, '+ hours').replace(/ ساعات| ساعة/g, ' hours');
    return '<p class="card__perf">' +
      '<span class="perf-label">' + esc(K.t('card.sillage')) + ':</span> <span class="perf-val">' + esc(sil) + '</span>' +
      '<span class="perf-sep"> · </span>' +
      '<span class="perf-label">' + esc(K.t('card.longevity')) + ':</span> <span class="perf-val">' + esc(lon) + '</span>' +
    '</p>';
  }

  function stockLine(p, K) {
    const out = p.stock === 'out';
    const low = p.stock === 'low';
    return '<span class="stock stock--' + (out ? 'out' : (low ? 'low' : 'in')) + '">' +
      '<span class="stock__dot"></span>' + esc(K.t(out ? 'stock.out' : (low ? 'stock.low' : 'stock.in'))) + '</span>';
  }

  function notesRow(list, labelKey, K) {
    if (!list || !list.length) return '';
    const chips = list.map(n => '<span class="note-chip">' + esc(K.tr(n)) + '</span>').join('');
    return '<div class="notes-row"><h4>' + esc(K.t(labelKey)) + '</h4><div class="notes-chips">' + chips + '</div></div>';
  }


  function moreCarousel(p, K, en) {
    const coll = x => x.gender === 'women' ? 'women' : (x.season || 'winter');
    const mine = coll(p);
    const others = ALL_PRODUCTS.filter(x => x.id !== p.id && coll(x) === mine);
    if (!others.length) return '';
    const items = others.slice(0, 3).map(q => {
      const nm = en ? K.nameEn(q) : q.name_ar;
      return '<a class="more-card" href="product.html?id=' + esc(q.id) + '">' +
        '<img src="../' + esc(q.image) + '" alt="' + esc(nm) + '" loading="lazy"/>' +
        '<span class="more-card__name">' + esc(nm) + '</span></a>';
    }).join('');
    return '<section class="more" aria-label="More">' +
      '<h2 class="section-heading">' + esc(K.t('detail.more')) + '</h2>' +
      '<div class="more-row">' + items + '</div></section>';
  }

  function render() {
    const root = document.getElementById('detail-root');
    const K = window.KIMIS;
    if (!K || !root) return;
    const en = K.lang === 'en';

    if (!PRODUCT) {
      root.innerHTML = '<p class="detail-loading">' + esc(K.t('detail.error')) +
        ' <a href="index.html">' + esc(K.t('detail.home')) + '</a></p>';
      return;
    }

    const p = PRODUCT;
    const name = en ? K.nameEn(p) : p.name_ar;
    const inspired = en
      ? esc(p.inspired_en) + (p.brand_en ? ' <span class="inspired-en">(' + esc(p.brand_en) + ')</span>' : '')
      : esc(p.inspired_ar);
    const wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(p.order_text);
    const badge = p.badge ? '<span class="card__placeholder-badge">' + esc(K.tr(p.badge)) + '</span>' : '';

    document.title = name + ' | KIMI\'S';

    const imgCls = 'detail-image' + (p.wide_image ? ' detail-image--wide' : '');
    const imgSrc = p.wide_image || p.image;
    const shots = [imgSrc].concat(p.packaging_image ? [p.packaging_image] : []);
    let slider;
    if (shots.length > 1) {
      slider = '<div class="detail-slider">' +
        '<div class="detail-slider__track" data-detail-track>' +
          shots.map(function (s, i) {
            return '<div class="detail-slide"><img class="' + imgCls + '" src="../' + esc(s) + '" alt="' + esc(name) + (i ? ' — packaging' : ' — KIMI\'S') + '" />' + (i === 0 ? badge : '') + '</div>';
          }).join('') +
        '</div>' +
        '<div class="detail-slider__dots" data-detail-dots>' +
          shots.map(function (s, i) { return '<button type="button" class="dot' + (i === 0 ? ' is-active' : '') + '" aria-label="' + (i + 1) + '"></button>'; }).join('') +
        '</div>' +
      '</div>';
    } else {
      slider = '<img class="' + imgCls + '" src="../' + esc(imgSrc) + '" alt="' + esc(name) + ' — KIMI\'S" />' + badge;
    }

    root.innerHTML = '' +
    '<div class="detail-grid">' +
      '<div class="detail-image-wrap">' + slider + '</div>' +
      '<div class="detail-info">' +
        '<h1 class="detail-name">' + esc(name) + '</h1>' +
        '<p class="detail-story">' + esc(en ? (p.story_en || '') : (p.story_ar || '')) + '</p>' +
        (p.gender === 'musk'
          ? '<div class="size-btns size-btns--detail" role="group" aria-label="Size">' +
            '<button type="button" class="size-btn is-selected" data-size="3">' + esc(K.t('size.3')) + '</button>' +
            '<button type="button" class="size-btn" data-size="6">' + esc(K.t('size.6')) + '</button>' +
            '<button type="button" class="size-btn" data-size="12">' + esc(K.t('size.12')) + '</button>' +
          '</div>' +
          '<div class="detail-price-row">' +
            '<span class="card__price" id="detail-price">' + (p.size_prices ? p.size_prices['3'] : esc(p.price)) + '</span> ' +
            '<span class="card__currency">' + esc(K.t('card.currency')) + '</span>' +
          '</div>' +
          '<div class="card__stock">' + stockLine(p, K) + '</div>' +
          '<button type="button" class="btn btn--ghost detail-add" id="musk-add" data-add="' + esc(p.id) + '|3">' + esc(K.t('detail.add')) + '</button>'
          : (p.id === 'royal' ? '' : '<p class="card__inspired"><span class="inspired-label">' + esc(K.t('card.inspired')) + '</span> ' + inspired + '</p>') +
          perfLine(p, K, en) +
          '<div class="card__stock">' + stockLine(p, K) + '</div>' +
          '<div class="detail-price-row">' +
            '<span class="card__price">' + esc(p.price) + '</span> ' +
            '<span class="card__currency">' + esc(K.t('card.currency')) + '</span> ' +
            '<span class="card__volume">' + esc(K.tr(p.volume)) + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn--ghost detail-add" data-add="' + esc(p.id) + '">' + esc(K.t('detail.add')) + '</button>') +
      '</div>' +
    '</div>' +
    (p.gender === 'musk' ? '' :
    '<section class="notes" aria-label="Notes">' +
      '<h2 class="section-heading">' + esc(K.t('notes.title')) + '</h2>' +
      notesRow(p.notes_top, 'notes.top', K) +
      notesRow(p.notes_mid, 'notes.mid', K) +
      notesRow(p.notes_base, 'notes.base', K) +
    '</section>') +
    moreCarousel(p, K, en);


  }

  window.KIMIS_rerender = render;

  const id = new URLSearchParams(location.search).get('id');
  fetch('../data/products.json?v=20')
    .then(r => r.json())
    .then(data => {
      ALL_PRODUCTS = data.products || [];
      PRODUCT = ALL_PRODUCTS.find(p => p.id === id) || null;
      render();
    })
    .catch(() => { PRODUCT = null; render(); });

  /* Packaging slider: dots drive the track, track scroll syncs the dots */
  document.addEventListener('click', (e) => {
    const dot = e.target.closest('.detail-slider__dots .dot');
    if (!dot) return;
    const wrap = dot.closest('.detail-slider');
    const track = wrap && wrap.querySelector('[data-detail-track]');
    if (!track) return;
    const dots = Array.prototype.slice.call(wrap.querySelectorAll('.dot'));
    const i = dots.indexOf(dot);
    const rtl = getComputedStyle(track).direction === 'rtl';
    track.scrollTo({ left: (rtl ? -1 : 1) * track.clientWidth * i, behavior: 'smooth' });
  });

  document.addEventListener('scroll', (e) => {
    const track = e.target && e.target.closest ? e.target.closest('[data-detail-track]') : null;
    if (!track) return;
    const wrap = track.closest('.detail-slider');
    const dots = Array.prototype.slice.call(wrap.querySelectorAll('.dot'));
    const i = Math.round(Math.abs(track.scrollLeft) / track.clientWidth);
    dots.forEach((d, j) => d.classList.toggle('is-active', j === i));
  }, true);

  /* Musk size → price + add-to-cart key */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.size-btn');
    if (!btn || !PRODUCT || !PRODUCT.size_prices) return;
    const priceEl = document.getElementById('detail-price');
    if (priceEl) priceEl.textContent = PRODUCT.size_prices[btn.dataset.size];
    const addBtn = document.getElementById('musk-add');
    if (addBtn) addBtn.setAttribute('data-add', PRODUCT.id + '|' + btn.dataset.size);
  });

})();
