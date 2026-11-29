// KIMI'S v2 — cart + cash-on-delivery checkout (secondary path; WhatsApp stays primary)
(function () {
  'use strict';

  const ORDER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbztVLzUruKq7wTS9rCUDB8dKKKaAw6J01PTXUnBgcFFfnaNQ_H6Hd0gmHrAZRIhpwjs9g/exec';
  const WA_NUMBER = '201099552221';
  const STORE_KEY = 'kimis_cart';

  const GOVS = [
    ['Cairo', 'القاهرة'], ['Giza', 'الجيزة'], ['Alexandria', 'الإسكندرية'],
    ['Qalyubia', 'القليوبية'], ['Port Said', 'بورسعيد'], ['Suez', 'السويس'],
    ['Luxor', 'الأقصر'], ['Dakahlia', 'الدقهلية'], ['Sharqia', 'الشرقية'],
    ['Gharbia', 'الغربية'], ['Monufia', 'المنوفية'], ['Kafr El Sheikh', 'كفر الشيخ'],
    ['Beheira', 'البحيرة'], ['Damietta', 'دمياط'], ['Ismailia', 'الإسماعيلية'],
    ['Faiyum', 'الفيوم'], ['Beni Suef', 'بني سويف'], ['Minya', 'المنيا'],
    ['Asyut', 'أسيوط'], ['Sohag', 'سوهاج'], ['Qena', 'قنا'], ['Aswan', 'أسوان'],
    ['Red Sea', 'البحر الأحمر'], ['New Valley', 'الوادي الجديد'], ['Matrouh', 'مطروح'],
    ['North Sinai', 'شمال سيناء'], ['South Sinai', 'جنوب سيناء']
  ];
  function feeFor(govEn) { return govEn === 'Faiyum' ? 30 : 110; }

  let PRODUCTS = [];
  let cart = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function K() { return window.KIMIS; }
  function prod(id) { return PRODUCTS.find(p => p.id === id); }
  function parseKey(key) { const i = key.indexOf('|'); return i < 0 ? { id: key, size: null } : { id: key.slice(0, i), size: key.slice(i + 1) }; }
  function entries() {
    return Object.keys(cart).map(key => {
      const k = parseKey(key); const p = prod(k.id);
      return p ? { p: p, qty: cart[key], size: k.size, key: key } : null;
    }).filter(x => x && x.qty > 0);
  }
  function count() { return entries().reduce((n, x) => n + x.qty, 0); }
  function unitPrice(x) { return (x.size && x.p.size_prices && x.p.size_prices[x.size]) || x.p.price; }
  function subtotal() { return entries().reduce((n, x) => n + unitPrice(x) * x.qty, 0); }
  function pname(p) { return K().lang === 'en' ? K().nameEn(p) : p.name_ar; }
  function itemName(x) { return pname(x.p) + (x.size ? ' ' + x.size + ' ml' : ''); }
  /* Egyptian mobile → 10-digit local part (1xxxxxxxxx), any prefix tolerated */
  function normEG(v) {
    let s = String(v || '').replace(/\D/g, '');
    while ((s.indexOf('0') === 0 || s.indexOf('20') === 0) && s.length > 10) {
      s = s.indexOf('20') === 0 ? s.slice(2) : s.slice(1);
    }
    if (s.indexOf('0') === 0) s = s.slice(1);
    return s;
  }

  /* ── Inject UI skeleton ── */
  function inject() {
    const nav = document.querySelector('.navbar');
    if (nav && !document.getElementById('cart-btn')) {
      const btn = document.createElement('button');
      btn.id = 'cart-btn';
      btn.className = 'cart-btn';
      btn.setAttribute('aria-label', 'Cart / السلة');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 7h12l1.2 13H4.8L6 7z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>' +
        '<span class="cart-count" id="cart-count" hidden>0</span>';
      const lang = document.getElementById('lang-toggle');
      if (lang && lang.parentNode === nav) nav.insertBefore(btn, lang);
      else (nav.querySelector('.navbar__inner') || nav).appendChild(btn);
      btn.addEventListener('click', openCart);
    }
    if (!document.getElementById('cart-root')) {
      const root = document.createElement('div');
      root.id = 'cart-root';
      document.body.appendChild(root);
    }
    if (!document.getElementById('wa-float')) {
      const wa = document.createElement('a');
      wa.id = 'wa-float';
      wa.className = 'wa-float';
      wa.href = '#';
      wa.setAttribute('aria-label', 'WhatsApp / واتساب');
      wa.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
      document.body.appendChild(wa);
      wa.addEventListener('click', function (e) {
        e.preventDefault();
        const en = K().lang === 'en';
        const msg = en ? "Hi KIMI'S! I'd like to ask about your fragrances." : 'مرحبًا كيميز، أودّ الاستفسار عن العطور.';
        window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      });
    }
  }

  /* ── Drawer ── */
  function drawerHTML() {
    const k = K(), en = k.lang === 'en';
    const list = entries();
    let body;
    if (!list.length) {
      body = '<p class="cart-empty">' + esc(k.t('cart.empty')) + '</p>';
    } else {
      body = list.map(x =>
        '<div class="cart-item">' +
          '<img src="../' + esc(x.p.image) + '" alt="" class="cart-item__img"/>' +
          '<div class="cart-item__info">' +
            '<span class="cart-item__name">' + esc(itemName(x)) + '</span>' +
            '<span class="cart-item__price">' + unitPrice(x) + ' ' + esc(k.t('card.currency')) + '</span>' +
          '</div>' +
          '<div class="cart-item__qty">' +
            '<button data-dec="' + esc(x.key) + '" aria-label="-">−</button>' +
            '<span>' + x.qty + '</span>' +
            '<button data-inc="' + esc(x.key) + '" aria-label="+">+</button>' +
          '</div>' +
        '</div>'
      ).join('');
    }
    const waText = list.map(x => itemName(x) + ' ×' + x.qty).join('، ') +
      ' (' + subtotal() + ' ' + k.t('card.currency') + ')';
    const wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('مرحبًا كيميز، أودّ طلب: ' + waText);
    return '' +
    '<div class="cart-overlay" id="cart-overlay"></div>' +
    '<aside class="cart-drawer" role="dialog" aria-label="' + esc(k.t('cart.title')) + '">' +
      '<div class="cart-head">' +
        '<h3>' + esc(k.t('cart.title')) + '</h3>' +
        '<button class="cart-close" id="cart-close" aria-label="Close">✕</button>' +
      '</div>' +
      '<div class="cart-body">' + body + '</div>' +
      (list.length ?
      '<div class="cart-foot">' +
        '<div class="cart-subtotal"><span>' + esc(k.t('cart.subtotal')) + '</span><span>' + subtotal() + ' ' + esc(k.t('card.currency')) + '</span></div>' +
        '<button class="btn btn--primary cart-checkout" id="cart-checkout">' + esc(k.t('cart.checkout')) + '</button>' +
        '<a class="cart-wa" href="' + wa + '" target="_blank" rel="noopener noreferrer">' + esc(k.t('cart.wa')) + '</a>' +
      '</div>' : '') +
    '</aside>';
  }

  function openCart() {
    let root = document.getElementById('cart-root');
    if (!root) { root = document.createElement('div'); root.id = 'cart-root'; document.body.appendChild(root); }
    root.innerHTML = drawerHTML();
    document.body.classList.add('cart-open');
    document.getElementById('cart-overlay').addEventListener('click', closeAll);
    document.getElementById('cart-close').addEventListener('click', closeAll);
    const co = document.getElementById('cart-checkout');
    if (co) co.addEventListener('click', openCheckout);
  }
  function closeAll() {
    const root = document.getElementById('cart-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('cart-open');
  }

  function bump() {
    const c = document.getElementById('cart-count');
    if (!c) return;
    const n = count();
    c.hidden = n === 0;
    c.textContent = n;
    c.classList.remove('cart-count--pop');
    void c.offsetWidth;
    c.classList.add('cart-count--pop');
  }

  let toastTimer = null;
  function toast(msg) {
    let el = document.getElementById('cart-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cart-toast';
      el.className = 'cart-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('cart-toast--show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('cart-toast--show'), 2000);
  }

  function add(id, openAfter) {
    cart[id] = (cart[id] || 0) + 1;
    save(); bump();
    if (openAfter) openCart();
    else toast(K().t('toast.added'));
  }

  /* ── Checkout ── */
  function checkoutHTML() {
    const k = K(), en = k.lang === 'en';
    const list = entries();
    const lines = list.map(x =>
      '<div class="co-line"><span>' + esc(itemName(x)) + ' ×' + x.qty + '</span><span>' + (unitPrice(x) * x.qty) + '</span></div>'
    ).join('');
    const govOpts = '<option value=""></option>' + GOVS.map(g =>
      '<option value="' + esc(g[0]) + '">' + esc(en ? g[0] : g[1]) + '</option>').join('');
    return '' +
    '<div class="cart-overlay" id="co-overlay"></div>' +
    '<div class="co-modal" role="dialog" aria-label="' + esc(k.t('co.title')) + '">' +
      '<div class="cart-head">' +
        '<h3>' + esc(k.t('co.title')) + '</h3>' +
        '<button class="cart-close" id="co-close" aria-label="Close">✕</button>' +
      '</div>' +
      '<div class="co-scroll">' +
        '<div class="co-summary">' +
          '<h4>' + esc(k.t('co.summary')) + '</h4>' + lines +
          '<div class="co-line co-delivery"><span>' + esc(k.t('co.delivery')) + '</span><span id="co-fee">—</span></div>' +
          '<div class="co-line co-total"><span>' + esc(k.t('co.total')) + '</span><span id="co-total">' + subtotal() + ' ' + esc(k.t('card.currency')) + '</span></div>' +
        '</div>' +
        '<form id="co-form" novalidate>' +
          '<label>' + esc(k.t('co.name')) + ' *<input type="text" name="name" required autocomplete="name"/></label>' +
          '<label>' + esc(k.t('co.phone')) + ' *<span class="co-phone-wrap"><span class="co-phone-prefix" dir="ltr">+20</span><input type="tel" name="phone" required inputmode="numeric" placeholder="1xxxxxxxxx" dir="ltr"/></span></label>' +
          '<label>' + esc(k.t('co.wa')) + ' *<span class="co-phone-wrap"><span class="co-phone-prefix" dir="ltr">+20</span><input type="tel" name="whatsapp" required inputmode="numeric" placeholder="1xxxxxxxxx" dir="ltr"/></span><span class="co-field-hint">' + esc(k.t('co.wa.hint')) + '</span></label>' +
          '<label>' + esc(k.t('co.gov')) + ' *<select name="gov" id="co-gov" required>' + govOpts + '</select></label>' +
          '<label>' + esc(k.t('co.address')) + ' *<input type="text" name="address" required autocomplete="street-address"/></label>' +
          '<label>' + esc(k.t('co.note')) + '<input type="text" name="note"/></label>' +
          '<input type="text" name="website" class="co-hp" tabindex="-1" autocomplete="off" aria-hidden="true"/>' +
          '<p class="co-error" id="co-error" hidden></p>' +
          '<button type="submit" class="btn btn--primary co-submit" id="co-submit">' + esc(k.t('co.submit')) + '</button>' +
        '</form>' +
      '</div>' +
    '</div>';
  }

  function openCheckout() {
    const root = document.getElementById('cart-root');
    root.innerHTML = checkoutHTML();
    document.getElementById('co-overlay').addEventListener('click', closeAll);
    document.getElementById('co-close').addEventListener('click', closeAll);
    const govSel = document.getElementById('co-gov');
    const feeEl = document.getElementById('co-fee');
    const totEl = document.getElementById('co-total');
    function updTotal() {
      const k = K();
      if (!govSel.value) { feeEl.textContent = '—'; totEl.textContent = subtotal() + ' ' + k.t('card.currency'); return; }
      const fee = feeFor(govSel.value);
      feeEl.textContent = fee + ' ' + k.t('card.currency');
      totEl.textContent = (subtotal() + fee) + ' ' + k.t('card.currency');
    }
    govSel.addEventListener('change', updTotal);
    document.getElementById('co-form').addEventListener('submit', function (e) {
      e.preventDefault();
      submitOrder(govSel.value);
    });
  }

  function submitOrder(govEn) {
    const k = K();
    const f = document.getElementById('co-form');
    const err = document.getElementById('co-error');
    const btn = document.getElementById('co-submit');
    const els = f.elements;
    const name = els.namedItem('name').value.trim();
    const phoneL = normEG(els.namedItem('phone').value);
    const whatsappL = normEG(els.namedItem('whatsapp').value);
    const address = els.namedItem('address').value.trim();
    const note = els.namedItem('note').value.trim();
    const honey = els.namedItem('website').value;
    err.hidden = true;
    if (!name || !phoneL || !govEn || !address) { err.textContent = k.t('err.required'); err.hidden = false; return; }
    if (!/^1[0-9]{9}$/.test(phoneL) || !/^1[0-9]{9}$/.test(whatsappL)) { err.textContent = k.t('err.phone'); err.hidden = false; return; }
    const phone = '20' + phoneL, whatsapp = '20' + whatsappL;
    btn.disabled = true;
    btn.textContent = k.t('co.sending');
    const ref = 'KM-' + Date.now().toString(36).toUpperCase().slice(-6);
    const govAr = (GOVS.find(g => g[0] === govEn) || [govEn, govEn])[1];
    const fee = feeFor(govEn);
    const payload = {
      ref: ref, name: name, phone: phone, whatsapp: whatsapp, gov: govAr, address: address, note: note,
      fee: fee, subtotal: subtotal(), lang: k.lang,
      items: entries().map(x => ({ name: (K().lang === 'en' ? K().nameEn(x.p) : x.p.name_ar), qty: x.qty, price: unitPrice(x), size: x.size ? x.size + ' ml' : '' })),
      total: subtotal() + fee, website: honey
    };
    fetch(ORDER_ENDPOINT, { method: 'POST', mode: 'no-cors', body: JSON.stringify(payload) })
      .then(() => {
        cart = {}; save(); bump();
        showSuccess(ref);
      })
      .catch(() => {
        btn.disabled = false;
        btn.textContent = k.t('co.submit');
        err.textContent = k.t('err.fail');
        err.hidden = false;
      });
  }

  function successHTML(ref) {
    const k = K();
    return '' +
    '<div class="cart-overlay" id="co-overlay"></div>' +
    '<div class="co-modal co-success" role="dialog" aria-label="' + esc(k.t('ok.title')) + '">' +
      '<div class="co-scroll co-success-inner">' +
        '<div class="co-check" aria-hidden="true">✓</div>' +
        '<h3>' + esc(k.t('ok.title')) + '</h3>' +
        '<p>' + esc(k.t('ok.body')) + '</p>' +
        '<p class="co-ref">' + esc(k.t('ok.ref')) + ': <strong>' + esc(ref) + '</strong></p>' +
        '<button class="btn btn--whatsapp co-back-primary" id="ok-back">' + esc(k.t('ok.back')) + '</button>' +
      '</div>' +
    '</div>';
  }
  function showSuccess(ref) {
    const root = document.getElementById('cart-root');
    root.innerHTML = successHTML(ref);
    document.getElementById('co-overlay').addEventListener('click', closeAll);
    document.getElementById('ok-back').addEventListener('click', closeAll);
  }

  /* ── Global delegation ── */
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-add],[data-inc],[data-dec]');
    if (!t) return;
    if (t.dataset.add) {
      add(t.dataset.add, false);
      t.classList.add('btn--added');
      setTimeout(() => t.classList.remove('btn--added'), 700);
      return;
    }
    const id = t.dataset.inc || t.dataset.dec;
    if (t.dataset.inc) cart[id] = (cart[id] || 0) + 1;
    else { cart[id] = (cart[id] || 0) - 1; if (cart[id] <= 0) delete cart[id]; }
    save(); bump(); openCart();
  });

  /* ── Language re-render hook ── */
  function hookRerender() {
    const prev = window.KIMIS_rerender;
    window.KIMIS_rerender = function () {
      if (prev) prev();
      if (document.body.classList.contains('cart-open')) {
        const modal = document.querySelector('.co-modal');
        const success = document.querySelector('.co-success');
        if (success) { /* keep success open as-is */ }
        else if (modal) openCheckout();
        else openCart();
      }
      bump();
    };
  }

  fetch('../data/products.json?v=19')
    .then(r => r.json())
    .then(d => { PRODUCTS = d.products || []; bump(); })
    .catch(() => {});

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { inject(); hookRerender(); bump(); });
  } else {
    inject(); hookRerender(); bump();
  }
})();
