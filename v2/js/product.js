// KIMI'S v2 — dedicated product page (bilingual, no compare content)
(function () {
  'use strict';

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
    const items = others.map(q => {
      const nm = en ? K.nameEn(q) : q.name_ar;
      return '<a class="more-card" href="product.html?id=' + esc(q.id) + '">' +
        '<img src="../' + esc(q.image) + '" alt="' + esc(nm) + '" loading="lazy"/>' +
        '<span class="more-card__name">' + esc(nm) + '</span></a>';
    }).join('');
    return '<section class="more" aria-label="More">' +
      '<h2 class="section-heading">' + esc(K.t('detail.more')) + '</h2>' +
      '<div class="more-track" dir="ltr">' + items + '</div></section>';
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

    const origTag = esc(K.t('detail.original')) +
      (p.id === 'royal' ? '' : ' — ' + (en ? esc(p.inspired_en) : esc(p.inspired_ar)));
    const slider = p.orig_image
      ? '<div class="detail-slider" dir="ltr">' +
          '<div class="detail-slider__track">' +
            '<div class="detail-slide"><img class="detail-image" src="../' + esc(p.image) + '" alt="' + esc(name) + ' — KIMI\'S" />' + badge +
              '<span class="slide-tag">KIMI\'S</span></div>' +
            '<div class="detail-slide"><img class="detail-image detail-image--orig" src="../' + esc(p.orig_image) + '" alt="' + origTag + '" />' +
              '<span class="slide-tag">' + origTag + '</span></div>' +
          '</div>' +
          '<div class="detail-slider__dots">' +
            '<button type="button" class="dot is-active" data-i="0" aria-label="KIMI\'S"></button>' +
            '<button type="button" class="dot" data-i="1" aria-label="' + esc(K.t('detail.original')) + '"></button>' +
          '</div>' +
        '</div>'
      : '<img class="detail-image" src="../' + esc(p.image) + '" alt="' + esc(name) + ' — KIMI\'S" />' + badge;

    root.innerHTML = '' +
    '<div class="detail-grid">' +
      '<div class="detail-image-wrap">' + slider + '</div>' +
      '<div class="detail-info">' +
        '<h1 class="detail-name">' + esc(name) + '</h1>' +
        (p.id === 'royal' ? '' : '<p class="card__inspired"><span class="inspired-label">' + esc(K.t('card.inspired')) + '</span> ' + inspired + '</p>') +
        perfLine(p, K, en) +
        '<div class="detail-price-row">' +
          '<span class="card__price">' + esc(p.price) + '</span> ' +
          '<span class="card__currency">' + esc(K.t('card.currency')) + '</span> ' +
          '<span class="card__volume">' + esc(K.tr(p.volume)) + '</span>' +
        '</div>' +
        '<a href="' + wa + '" class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">' + WA_ICON + esc(K.t('detail.order')) + '</a>' +
      '</div>' +
    '</div>' +
    '<section class="notes" aria-label="Notes">' +
      '<h2 class="section-heading">' + esc(K.t('notes.title')) + '</h2>' +
      notesRow(p.notes_top, 'notes.top', K) +
      notesRow(p.notes_mid, 'notes.mid', K) +
      notesRow(p.notes_base, 'notes.base', K) +
    '</section>' +
    moreCarousel(p, K, en);

    const track = root.querySelector('.detail-slider__track');
    if (track) {
      const dots = Array.from(root.querySelectorAll('.detail-slider__dots .dot'));
      track.addEventListener('scroll', function () {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((d, j) => d.classList.toggle('is-active', j === i));
      }, { passive: true });
      dots.forEach(d => d.addEventListener('click', function () {
        track.scrollTo({ left: track.clientWidth * Number(d.dataset.i), behavior: 'smooth' });
      }));
    }

    const mt = root.querySelector('.more-track');
    if (mt) {
      let timer = null, resume = null;
      const step = () => {
        const card = mt.querySelector('.more-card');
        if (!card) return;
        const w = card.offsetWidth + 10;
        if (mt.scrollLeft + mt.clientWidth >= mt.scrollWidth - 8) mt.scrollTo({ left: 0, behavior: 'smooth' });
        else mt.scrollBy({ left: w, behavior: 'smooth' });
      };
      const start = () => { stop(); timer = setInterval(step, 2600); };
      const stop = () => { if (timer) clearInterval(timer); timer = null; };
      mt.addEventListener('pointerdown', () => { stop(); if (resume) clearTimeout(resume); });
      mt.addEventListener('pointerup', () => { resume = setTimeout(start, 3500); });
      mt.addEventListener('pointercancel', () => { resume = setTimeout(start, 3500); });
      start();
    }
  }

  window.KIMIS_rerender = render;

  const id = new URLSearchParams(location.search).get('id');
  fetch('../data/products.json?v=6')
    .then(r => r.json())
    .then(data => {
      ALL_PRODUCTS = data.products || [];
      PRODUCT = ALL_PRODUCTS.find(p => p.id === id) || null;
      render();
    })
    .catch(() => { PRODUCT = null; render(); });
})();
