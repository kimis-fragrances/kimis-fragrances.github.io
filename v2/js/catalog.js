// KIMI'S v2 — bilingual catalog renderer (EN default / AR toggle)
(function () {
  'use strict';

  const WA_NUMBER = '201099552221';
  const WA_ICON = '<svg class="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  let PRODUCTS = [];

  // Mood assignments (fixed per product, user-approved). Dual moods allowed.
  window.KIMIS_MOODMAP = window.KIMIS_MOODMAP || {fivar:['sweet','warm'],fruza:['fresh'],prestige:['fresh'],aura:['warm'],phantom:['sweet','warm'],tropica:['fresh'],symphoria:['fresh'],inferno:['sweet'],glaze:['sweet'],fairy:['floral'],desire:['floral'],clean:['fresh'],'musk-pomegranate':['musky'],'musk-vanilla':['musky'],'musk-powder':['musky'],'caramel-elixir':['sweet'],athar:['floral','warm','woody'],priscus:['fresh'],royal:['musky','floral'],berry:['sweet','floral'],'midnight-rose':['floral']};

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const SILL_EN = { 'قوي': 'Strong', 'قوي جدًا': 'Very strong', 'متوسط': 'Moderate', 'هادئ': 'Soft', 'متوسط إلى قوي': 'Moderate to strong', 'هادئ قريب من الجلد': 'Intimate' };

  function stockLine(p, K) {
    const out = p.stock === 'out';
    const low = p.stock === 'low';
    return '<span class="stock stock--' + (out ? 'out' : (low ? 'low' : 'in')) + '">' +
      '<span class="stock__dot"></span>' + esc(K.t(out ? 'stock.out' : (low ? 'stock.low' : 'stock.in'))) + '</span>';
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

  function cardClass(p, section) {
    if (p.gender === 'musk') return 'musk';
    if (section === 'unisex' || p.gender === 'unisex') return 'unisex';
    if (section === 'women' || p.gender === 'women') return 'women';
    return p.season || 'none';
  }

  function cardHTML(p, section) {
    const K = window.KIMIS, en = K.lang === 'en';
    const wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(p.order_text);
    const badge = p.badge ? '<span class="card__placeholder-badge">' + esc(K.tr(p.badge)) + '</span>' : '';
    const name = en ? K.nameEn(p) : p.name_ar;
    const inspired = en
      ? esc(p.inspired_en) + ' <span class="inspired-en">(' + esc(p.brand_en) + ')</span>'
      : esc(p.inspired_ar);
    const oosTag = p.stock === 'out' ? '<span class="card__oos-tag">' + esc(K.t('stock.out')) + '</span>' : '';
    return '' +
    '<article class="product-card card--' + cardClass(p, section) + '" role="listitem" aria-label="' + esc(name) + '">' +
      '<a class="card__link" href="product.html?id=' + esc(p.id) + '" tabindex="-1" aria-hidden="true">' +
        '<div class="card__image-wrap">' +
          '<img src="../' + esc(p.image) + '" alt="' + esc(name) + ' — KIMI\'S" class="card__image" loading="lazy" width="400" height="260"/>' +
          '<div class="card__image-overlay" aria-hidden="true"></div>' + badge + oosTag +
        '</div>' +
      '</a>' +
      '<div class="card__body">' +
        '<a class="card__link" href="product.html?id=' + esc(p.id) + '">' +
          '<h3 class="card__name">' + esc(name) + '</h3>' +
        '</a>' +
        (p.gender === 'musk'
          ? '<p class="card__inspired card__story">' + esc(en ? (p.story_en || '') : (p.story_ar || '')) + '</p>' +
            (p.size_prices
              ? '<div class="card__sizes" role="group" aria-label="' + 'Size' + '">' +
                ['3', '6', '12'].map(function (sz, i) {
                  return '<button type="button" class="card__size' + (i === 0 ? ' is-active' : '') + '" data-size="' + sz + '" data-price="' + p.size_prices[sz] + '" aria-pressed="' + (i === 0) + '">' + esc(K.t('size.' + sz)) + ' · ' + p.size_prices[sz] + '</button>';
                }).join('') +
              '</div>' +
              '<div class="card__price-row">' +
                '<span class="card__price">' + p.size_prices['3'] + '</span>' +
                '<span class="card__currency">' + esc(K.t('card.currency')) + '</span>' +
                '<span class="card__volume">' + esc(K.t('size.3')) + '</span>' +
              '</div>'
              : '') +
            '<div class="card__stock">' + stockLine(p, K) + '</div>' +
            (p.size_prices
              ? '<div class="card__actions">' +
                  '<button type="button" class="btn btn--ghost btn--sm" data-add="' + esc(p.id) + '|3">' + esc(K.t('card.add')) + '</button>' +
                '</div>'
              : '')
          : (p.id === 'royal' ? '' : '<p class="card__inspired"><span class="inspired-label">' + esc(K.t('card.inspired')) + '</span> ' + inspired + '</p>') +
            perfLine(p, K, en) +
            '<div class="card__price-row">' +
              '<span class="card__price">' + esc(p.price) + '</span>' +
              '<span class="card__currency">' + esc(K.t('card.currency')) + '</span>' +
              '<span class="card__volume">' + esc(K.tr(p.volume)) + '</span>' +
            '</div>' +
            '<div class="card__stock">' + stockLine(p, K) + '</div>' +
            '<div class="card__actions">' +
              '<button type="button" class="btn btn--ghost btn--sm" data-add="' + esc(p.id) + '">' + esc(K.t('card.add')) + '</button>' +
            '</div>') +
      '</div>' +
    '</article>';
  }

  function pick(products, section) {
    const also = p => (p.also_in || []).indexOf(section) !== -1;
    if (section === 'all') return products.slice();
    if (section === 'men') return products.filter(p => p.gender === 'men' || also(p) || (p.also_in || []).some(x => x === 'winter' || x === 'summer'));
    if (section === 'women') return products.filter(p => p.gender === 'women' || also(p));
    if (section === 'musk') return products.filter(p => p.gender === 'musk' || also(p));
    if (section === 'winter') return products.filter(p => (p.gender === 'men' && p.season === 'winter') || also(p));
    if (section === 'summer') return products.filter(p => (p.gender === 'men' && p.season === 'summer') || also(p));
    if (section === 'unisex') return products.filter(p => p.gender === 'unisex' || also(p));
    if (section === 'moodpage') return products.filter(p => ((window.KIMIS_MOODMAP||{})[p.id]||[]).indexOf(window.KIMIS_MOODPAGE) > -1);
    return [];
  }

  function renderAll() {
    document.querySelectorAll('.products-grid[data-section]').forEach(grid => {
      const picked = pick(PRODUCTS, grid.dataset.section);
      if (!picked.length && grid.dataset.section === 'moodpage') {
        const AR = (new URLSearchParams(location.search).get('lang') || localStorage.getItem('kimis-lang') || 'en') === 'ar';
        grid.innerHTML = '<p class="mood-empty" style="grid-column:1/-1;text-align:center;opacity:.7;padding:2rem 0">' + (AR ? 'لا توجد عطور في هذا المزاج بعد' : 'No perfumes in this mood yet') + '</p>';
      } else {
        grid.innerHTML = picked.map(p => cardHTML(p, grid.dataset.section)).join('');
      }
    });
    if (window.KIMIS_observeCards) window.KIMIS_observeCards();
    // Land on the requested section when arriving via a #hash from another page
    if (location.hash) {
      const scrollToHash = () => { const el = document.querySelector(location.hash); if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' }); };
      [0, 400, 1200, 2500, 4000].forEach((ms) => setTimeout(scrollToHash, ms));
      window.addEventListener('load', scrollToHash, { once: true });
    }
  }

  document.addEventListener('click', function (e) {
    const chip = e.target.closest('.card__size[data-size]');
    if (!chip) return;
    const card = chip.closest('.product-card');
    if (!card) return;
    const K = window.KIMIS;
    card.querySelectorAll('.card__size').forEach(function (c) {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const price = card.querySelector('.card__price');
    const vol = card.querySelector('.card__volume');
    const add = card.querySelector('[data-add]');
    if (price) price.textContent = chip.dataset.price;
    if (vol) vol.textContent = K.t('size.' + chip.dataset.size);
    if (add) add.setAttribute('data-add', add.getAttribute('data-add').split('|')[0] + '|' + chip.dataset.size);
  });

  window.KIMIS_rerender = renderAll;

  fetch('../data/products.json?v=20')
    .then(r => r.json())
    .then(data => { PRODUCTS = data.products; renderAll(); })
    .catch(err => { console.error('catalog load failed', err); });
})();
