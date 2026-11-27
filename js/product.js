// KIMI'S — product detail + comparison page renderer
(function () {
  'use strict';

  const WA_NUMBER = '201099552221';
  const WA_ICON = '<svg class="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notesList(label, notes) {
    if (!notes || !notes.length) return '';
    return '<div class="notes-row"><h4>' + label + '</h4><div class="notes-chips">' +
      notes.map(n => '<span class="note-chip">' + esc(n) + '</span>').join('') + '</div></div>';
  }

  function render(p) {
    const wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(p.order_text);
    const badge = p.badge ? '<span class="card__placeholder-badge">' + esc(p.badge) + '</span>' : '';
    document.title = "KIMI'S | " + p.name_ar + ' — مقارنة بالأصلي';
    return '' +
    '<div class="detail-grid">' +
      '<div class="detail-image-wrap">' +
        '<img src="' + esc(p.image) + '" alt="عطر ' + esc(p.name_ar) + ' — KIMI\'S" class="detail-image"/>' + badge +
      '</div>' +
      '<div class="detail-info">' +
        '<h1 class="detail-name">' + esc(p.name_ar) + '</h1>' +
        '<p class="card__inspired"><span class="inspired-label">مستوحى من</span> ' + esc(p.inspired_ar) +
        ' <span class="inspired-en">(' + esc(p.inspired_en) + ' — ' + esc(p.brand_en) + ')</span></p>' +
        '<div class="card__price-row detail-price-row">' +
          '<span class="card__price">' + esc(p.price) + '</span>' +
          '<span class="card__currency">جنيه</span>' +
          '<span class="card__volume">' + esc(p.volume) + '</span>' +
        '</div>' +
        '<a href="' + wa + '" class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">' + WA_ICON + 'اطلب عبر واتساب</a>' +
      '</div>' +
    '</div>' +

    '<section class="compare" aria-labelledby="compare-title">' +
      '<h2 class="section-heading" id="compare-title">المقارنة مع الأصلي</h2>' +
      '<div class="compare-table-wrap">' +
      '<table class="compare-table">' +
        '<thead><tr><th></th><th>الأصلي<br><span class="compare-sub">' + esc(p.inspired_en) + '</span></th><th>KIMI\'S<br><span class="compare-sub">' + esc(p.name_ar) + '</span></th></tr></thead>' +
        '<tbody>' +
          '<tr><th>الثبات</th><td>' + esc(p.orig_longevity) + '</td><td>' + esc(p.kimis_longevity) + '</td></tr>' +
          '<tr><th>الفوحان</th><td>' + esc(p.orig_sillage) + '</td><td>' + esc(p.kimis_sillage) + '</td></tr>' +
        '</tbody>' +
      '</table>' +
      '</div>' +
      '<p class="compare-note">أداء عطرنا مقاس على بشرة حقيقية وقريب جدًا من الأصلي بفرق بسيط.</p>' +
    '</section>' +

    '<section class="notes" aria-labelledby="notes-title">' +
      '<h2 class="section-heading" id="notes-title">نوتات العطر الأصلي</h2>' +
      '<p class="notes-meta">' + esc(p.orig_family) + ' · صدر سنة ' + esc(p.orig_year) + '</p>' +
      notesList('المقدمة', p.notes_top) +
      notesList('القلب', p.notes_mid) +
      notesList('القاعدة', p.notes_base) +
      '<p class="notes-source">مصدر بيانات الأصلي: <a href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">Fragrantica</a> (تقييمات ومراجعات المستخدمين)</p>' +
    '</section>';
  }

  const id = new URLSearchParams(location.search).get('id');
  fetch('data/products.json')
    .then(r => r.json())
    .then(data => {
      const p = data.products.find(x => x.id === id) || data.products[0];
      document.getElementById('detail').innerHTML = render(p);
    })
    .catch(err => {
      console.error(err);
      document.getElementById('detail').innerHTML = '<p class="detail-loading">حصلت مشكلة في تحميل التفاصيل. <a href="index.html">ارجع للرئيسية</a></p>';
    });
})();
