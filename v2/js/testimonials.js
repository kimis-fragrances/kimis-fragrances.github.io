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
        track.innerHTML = '<div class="testi-inner">' + list.map(card).join('') + list.map(card).join('') + '</div>';
      };
      paint();
      sec.hidden = false;

      // re-label on language toggle
      const prev = window.KIMIS_rerender;
      window.KIMIS_rerender = function () { if (prev) prev(); paint(); };


      };
      track.addEventListener('pointerdown', () => { paused = true; if (resume) clearTimeout(resume); });
      const release = () => { resume = setTimeout(() => { paused = false; }, 1500); };
      track.addEventListener('pointerup', release);
      track.addEventListener('pointercancel', release);
      requestAnimationFrame(tick);
    })
    .catch(() => {});
})();
