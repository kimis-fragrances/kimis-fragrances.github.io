// KIMI'S v2 — cart + cash-on-delivery checkout (secondary path; WhatsApp stays primary)
(function () {
  'use strict';

  const ORDER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbztVLzUruKq7wTS9rCUDB8dKKKaAw6J01PTXUnBgcFFfnaNQ_H6Hd0gmHrAZRIhpwjs9g/exec';
  const WA_NUMBER = '201099552221';
  const STORE_KEY = 'kimis_cart';
  (function(){var s=document.createElement('style');s.textContent="\n.kco-pay{margin:4px 0 2px}.kco-pay__h{font-size:13px;margin:0 0 6px;opacity:.8}\n.kco-opt{display:flex;align-items:center;gap:10px;border:1px solid rgba(128,128,128,.45);border-radius:10px;padding:8px 11px;margin:0 0 6px;cursor:pointer;min-height:44px;background:transparent;color:inherit;width:100%;text-align:start;font:inherit}\n.kco-opt[aria-checked=true]{border-color:var(--text-white,#111);box-shadow:inset 0 0 0 1px var(--text-white,#111)}\n.kco-dot{width:16px;height:16px;border-radius:50%;border:1.5px solid currentColor;flex:none;position:relative}\n.kco-opt[aria-checked=true] .kco-dot::after{content:'';position:absolute;inset:3px;border-radius:50%;background:currentColor}\n.kco-opt b{font-weight:600;font-size:14.5px;flex:1}\n.kco-logo{display:block;flex:none;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}\n.kco-logo--vf{width:22px;height:22px;--m:url(\"data:image/svg+xml,%3Csvg role=%22img%22 viewBox=%220 0 24 24%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M12 0A12 12 0 0 0 0 12A12 12 0 0 0 12 24A12 12 0 0 0 24 12A12 12 0 0 0 12 0M16.25 1.12C16.57 1.12 16.9 1.15 17.11 1.22C14.94 1.67 13.21 3.69 13.22 6C13.22 6.05 13.22 6.11 13.23 6.17C16.87 7.06 18.5 9.25 18.5 12.28C18.54 15.31 16.14 18.64 12.09 18.65C8.82 18.66 5.41 15.86 5.39 11.37C5.38 8.4 7 5.54 9.04 3.85C11.04 2.19 13.77 1.13 16.25 1.12Z%22/%3E%3C/svg%3E\")}\n.kco-logo--ip{width:32px;height:13px;--m:url(data:image/png;base64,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)}\n.kco-logo--cod{width:22px;height:22px;display:flex;background:none;-webkit-mask:none;mask:none}\n.kco-det{border:1px dashed rgba(128,128,128,.55);border-radius:10px;padding:9px 11px;margin:0 0 6px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.kco-det[hidden]{display:none}\n.kco-num{font-size:17px;font-weight:500;letter-spacing:.02em;direction:ltr;font-variant-numeric:lining-nums tabular-nums;line-height:1.2}\n.kco-holder{font-size:12px;opacity:.7;direction:ltr;text-align:start}\n.kco-copy{background:var(--text-white,#111);color:var(--bg-primary,#fff);border:0;border-radius:9px;padding:0 12px;min-height:40px;min-width:58px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;font-size:12px;font-weight:500;letter-spacing:.03em;cursor:pointer}\nhtml[lang=ar] .kco-copy{font-family:'Segoe UI',Tahoma,'Noto Sans Arabic',Arial,sans-serif;font-size:13px;letter-spacing:0}\n.kco-hint{margin:0 0 6px}.kco-hint[hidden]{display:none}.kco-hint p{font-size:12px;opacity:.75;margin:0 0 6px}.kco-wa{display:flex;align-items:center;justify-content:center;min-height:42px;border-radius:10px;border:1px solid var(--text-white,#111);color:inherit;text-decoration:none;font-size:14px;font-weight:600}\n.kco-logo--vf,.kco-logo--ip{-webkit-mask:none;mask:none;background-color:#fff;background-repeat:no-repeat;background-position:center;background-origin:content-box;border-radius:7px;box-sizing:content-box;padding:3px}.kco-logo--vf{width:22px;height:22px;background-image:url(\"data:image/svg+xml,%3Csvg fill=%22%23E60000%22 role=%22img%22 viewBox=%220 0 24 24%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ctitle%3EVodafone%3C/title%3E%3Cpath d=%22M12 0A12 12 0 0 0 0 12A12 12 0 0 0 12 24A12 12 0 0 0 24 12A12 12 0 0 0 12 0M16.25 1.12C16.57 1.12 16.9 1.15 17.11 1.22C14.94 1.67 13.21 3.69 13.22 6C13.22 6.05 13.22 6.11 13.23 6.17C16.87 7.06 18.5 9.25 18.5 12.28C18.54 15.31 16.14 18.64 12.09 18.65C8.82 18.66 5.41 15.86 5.39 11.37C5.38 8.4 7 5.54 9.04 3.85C11.04 2.19 13.77 1.13 16.25 1.12Z%22/%3E%3C/svg%3E\");background-size:contain}.kco-logo--ip{width:34px;height:14px;padding:3px 4px;background-image:url(data:image/png;base64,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);background-size:contain}";document.head.appendChild(s);})();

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
