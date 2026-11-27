(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  fetch('../data/testimonials.json?v=2')
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      const list = d && Array.isArray(d.testimonials) ? d.testimonials.filter(t => t && t.text) : [];
      if (!list.length) return;                       // stay hidden until a real entry exists
      const sec = document.getElementById('testimonials');
      const track = document.getElementById('testi-track');
      if (!sec || !track) return;

      const K = window.KIMIS;
      const paint = () => {
        const by = K ? K.t('testi.by') : "KIMI'S customer";
        track.innerHTML = list.map(t =>
          '<figure class="testi-card" dir="auto">' +
            '<blockquote class="testi-card__quote">' + esc(t.text) + '</blockquote>' +
            '<figcaption class="testi-card__by">— ' + esc(by) + '</figcaption>' +
          '</figure>').join('');
      };
      paint();
      sec.hidden = false;

      // re-label on language toggle
      const prev = window.KIMIS_rerender;
      window.KIMIS_rerender = function () { if (prev) prev(); paint(); };

      // auto-advance, swipeable, pause while touching
      let timer = null, resume = null;
      const step = () => {
        const card = track.querySelector('.testi-card');
        if (!card) return;
        const w = card.offsetWidth + 14;
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) track.scrollTo({ left: 0, behavior: 'smooth' });
        else track.scrollBy({ left: w, behavior: 'smooth' });
      };
      const start = () => { stop(); timer = setInterval(step, 4000); };
      const stop = () => { if (timer) clearInterval(timer); timer = null; };
      track.addEventListener('pointerdown', () => { stop(); if (resume) clearTimeout(resume); });
      track.addEventListener('pointerup', () => { resume = setTimeout(start, 4000); });
      track.addEventListener('pointercancel', () => { resume = setTimeout(start, 4000); });
      start();
    })
    .catch(() => {});
})();
