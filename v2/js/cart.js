// KIMI'S v2 — cart + cash-on-delivery checkout (secondary path; WhatsApp stays primary)
(function () {
  'use strict';

  const ORDER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbztVLzUruKq7wTS9rCUDB8dKKKaAw6J01PTXUnBgcFFfnaNQ_H6Hd0gmHrAZRIhpwjs9g/exec';
  const WA_NUMBER = '201099552221';
  const STORE_KEY = 'kimis_cart';
  (function(){var s=document.createElement('style');s.textContent="\n.kco-pay{margin:4px 0 2px}.kco-pay__h{font-size:13px;margin:0 0 6px;opacity:.8}\n.kco-opt{display:flex;align-items:center;gap:10px;border:1px solid rgba(128,128,128,.45);border-radius:10px;padding:8px 11px;margin:0 0 6px;cursor:pointer;min-height:44px;background:transparent;color:inherit;width:100%;text-align:start;font:inherit}\n.kco-opt[aria-checked=true]{border-color:var(--text-white,#111);box-shadow:inset 0 0 0 1px var(--text-white,#111)}\n.kco-dot{width:16px;height:16px;border-radius:50%;border:1.5px solid currentColor;flex:none;position:relative}\n.kco-opt[aria-checked=true] .kco-dot::after{content:'';position:absolute;inset:3px;border-radius:50%;background:currentColor}\n.kco-opt b{font-weight:600;font-size:14.5px;flex:1}\n.kco-logo{display:block;flex:none;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}\n.kco-logo--vf{width:22px;height:22px;--m:url(\"data:image/svg+xml,%3Csvg role=%22img%22 viewBox=%220 0 24 24%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M12 0A12 12 0 0 0 0 12A12 12 0 0 0 12 24A12 12 0 0 0 24 12A12 12 0 0 0 12 0M16.25 1.12C16.57 1.12 16.9 1.15 17.11 1.22C14.94 1.67 13.21 3.69 13.22 6C13.22 6.05 13.22 6.11 13.23 6.17C16.87 7.06 18.5 9.25 18.5 12.28C18.54 15.31 16.14 18.64 12.09 18.65C8.82 18.66 5.41 15.86 5.39 11.37C5.38 8.4 7 5.54 9.04 3.85C11.04 2.19 13.77 1.13 16.25 1.12Z%22/%3E%3C/svg%3E\")}\n.kco-logo--ip{width:32px;height:13px;--m:url(data:image/png;base64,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)}\n.kco-logo--cod{width:22px;height:22px;display:flex;background:none;-webkit-mask:none;mask:none}\n.kco-det{border:1px dashed rgba(128,128,128,.55);border-radius:10px;padding:9px 11px;margin:0 0 6px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.kco-det[hidden]{display:none}\n.kco-num{font-size:17px;font-weight:500;letter-spacing:.02em;direction:ltr;font-variant-numeric:lining-nums tabular-nums;line-height:1.2}\n.kco-holder{font-size:12px;opacity:.7;direction:ltr;text-align:start}\n.kco-copy{background:var(--text-white,#111);color:var(--bg-primary,#fff);border:0;border-radius:9px;padding:0 12px;min-height:40px;min-width:58px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;font-size:12px;font-weight:500;letter-spacing:.03em;cursor:pointer}\nhtml[lang=ar] .kco-copy{font-family:'Segoe UI',Tahoma,'Noto Sans Arabic',Arial,sans-serif;font-size:13px;letter-spacing:0}\n.kco-hint{margin:0 0 6px}.kco-hint[hidden]{display:none}.kco-hint p{font-size:12px;opacity:.75;margin:0 0 6px}.kco-wa{display:flex;align-items:center;justify-content:center;min-height:42px;border-radius:10px;border:1px solid var(--text-white,#111);color:inherit;text-decoration:none;font-size:14px;font-weight:600}\n";document.head.appendChild(s);})();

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

  const PAYS = [
    { id: 'cod', en: 'Cash on Delivery', ar: 'الدفع عند الاستلام', logo: '<span class="kco-logo kco-logo--cod" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.01M18 14.5v.01" stroke-linecap="round" stroke-width="2"/></svg></span>' },
    { id: 'vodafone', en: 'Vodafone Cash', ar: 'فودافون كاش', num: '01004587474', hEn: 'Ahmed abdel****', hAr: 'احمد عبدالوا****', logo: '<span class="kco-logo kco-logo--vf" aria-hidden="true"></span>' },
    { id: 'instapay', en: 'InstaPay', ar: 'إنستا باي', num: '01026562072', hEn: 'Ahmed m*****', hAr: 'أحمد م****', logo: '<span class="kco-logo kco-logo--ip" aria-hidden="true"></span>' }
  ];
  function payHTML(en) {
    return '<div class="kco-pay" role="radiogroup" aria-label="' + (en ? 'Payment method' : 'طريقة الدفع') + '">' +
      '<p class="kco-pay__h">' + (en ? 'Payment method' : 'طريقة الدفع') + ' *</p>' +
      PAYS.map(function (p, i) {
        return '<button type="button" class="kco-opt" role="radio" aria-checked="' + (i === 0) + '" data-pay="' + p.id + '"><span class="kco-dot"></span>' + p.logo + '<b>' + (en ? p.en : p.ar) + '</b></button>';
      }).join('') +
      PAYS.filter(function (p) { return p.num; }).map(function (p) {
        return '<div class="kco-det" data-det="' + p.id + '" hidden><div><div class="kco-num">' + p.num + '</div><div class="kco-holder" dir="ltr">' + (en ? p.hEn : p.hAr) + '</div></div><button type="button" class="kco-copy" data-copy="' + p.num + '">' + (en ? 'COPY' : 'نسخ') + '</button></div>';
      }).join('') +
      '<div class="kco-hint" id="kco-hint" hidden><p>' + (en ? 'After you transfer the total, send us the transfer screenshot on WhatsApp.' : 'بعد ما تحوّل الإجمالي، ابعت لنا صورة التحويل على واتساب.') + '</p><a class="kco-wa" id="kco-wa" target="_blank" rel="noopener">' + (en ? 'Send the transfer screenshot' : 'ابعت صورة التحويل') + '</a></div>' +
    '</div>';
  }
  let PAY = 'cod';
  function updWa() {
    const a = document.getElementById('kco-wa'); if (!a) return;
    const en = K().lang === 'en';
    const p = PAYS.find(function (x) { return x.id === PAY; }) || PAYS[0];
    const tot = (document.getElementById('co-total') || {}).textContent || '';
    const nm = (document.querySelector('#co-form [name=name]') || {}).value || '';
    const msg = 'مرحبًا كيميز، حوّلت ثمن طلبي عبر ' + p.ar + (tot && tot.indexOf('—') < 0 ? ' (الإجمالي: ' + tot + ')' : '') + (nm ? ' - الاسم: ' + nm : '') + '. دي صورة التحويل:';
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }
  function wirePay() {
    const en = K().lang === 'en';
    PAY = 'cod';
    document.querySelectorAll('.kco-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        PAY = b.dataset.pay;
        document.querySelectorAll('.kco-opt').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
        document.querySelectorAll('.kco-det').forEach(function (d) { d.hidden = d.dataset.det !== PAY; });
        document.getElementById('kco-hint').hidden = PAY === 'cod';
        updWa();
      });
    });
    document.querySelectorAll('.kco-copy').forEach(function (b) {
      b.addEventListener('click', function () {
        const n = b.dataset.copy;
        function ok() { const o = b.innerHTML; b.textContent = en ? 'COPIED' : 'تم النسخ'; setTimeout(function () { b.innerHTML = o; }, 1600); }
        function fb() { const t = document.createElement('textarea'); t.value = n; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(t); ok(); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(n).then(ok, fb); else fb();
      });
    });
  }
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
    '<div class="co-modal" role="dialog" aria-label="' + esc(en ? 'Checkout' : 'إتمام الطلب') + '">' +
      '<div class="cart-head">' +
        '<h3>' + esc(en ? 'Checkout' : 'إتمام الطلب') + '</h3>' +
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
          payHTML(en) + '<input type="text" name="website" class="co-hp" tabindex="-1" autocomplete="off" aria-hidden="true"/>' +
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
    wirePay();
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
    govSel.addEventListener('change', function () { updTotal(); updWa(); });
    document.getElementById('co-form').addEventListener('input', updWa);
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
      ref: ref, payment: PAY, payment_label: (PAYS.find(function (p) { return p.id === PAY; }) || PAYS[0]).en, name: name, phone: phone, whatsapp: whatsapp, gov: govAr, address: address, note: (PAY === 'cod' ? '' : '[Payment: ' + (PAYS.find(function (p) { return p.id === PAY; })).en + '] ') + note,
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
