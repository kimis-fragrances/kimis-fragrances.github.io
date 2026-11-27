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
        const card = t =>
          '<figure class="testi-card" dir="auto">' +
            '<blockquote class="testi-card__quote">' + esc(t.text) + '</blockquote>' +
            '<figcaption class="testi-card__by">— ' + esc(by) + '</figcaption>' +
          '</figure>';
        track.innerHTML = list.map(card).join('') + list.map(card).join('');
      };
      paint();
      sec.hidden = false;

      // re-label on language toggle
      const prev = window.KIMIS_rerender;
      window.KIMIS_rerender = function () { if (prev) prev(); paint(); };

      // continuous smooth marquee, swipeable, pauses on touch
      let paused = false, resume = null;
      const SPEED = 0.45; // px per frame
      const tick = () => {
        if (!paused) {
          track.scrollLeft += SPEED;
          const half = track.scrollWidth / 2;
          if (track.scrollLeft >= half) track.scrollLeft -= half;
        }
        requestAnimationFrame(tick);
      };
      track.addEventListener('pointerdown', () => { paused = true; if (resume) clearTimeout(resume); });
      const release = () => { resume = setTimeout(() => { paused = false; }, 1500); };
      track.addEventListener('pointerup', release);
      track.addEventListener('pointercancel', release);
      requestAnimationFrame(tick);
    })
    .catch(() => {});
})();
