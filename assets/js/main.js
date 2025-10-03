// Smooth UX helpers
document.addEventListener('DOMContentLoaded', () => {
  // Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Intercept mailto with a richer subject/body
  const form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = (formData.get('name') || '').toString().trim();
      const phone = (formData.get('phone') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const message = (formData.get('message') || '').toString().trim();

      const subject = encodeURIComponent('Website Lead: Consultation Request');
      const body = encodeURIComponent(
        [
          `Name: ${name}`,
          `Phone: ${phone}`,
          email ? `Email: ${email}` : null,
          '',
          'Requirement:',
          message || '(not provided)'
        ].filter(Boolean).join('\n')
      );

      const mailto = `mailto:contact@cavaibhavjain.in?subject=${subject}&body=${body}`;
      // Try opening email client
      window.location.href = mailto;

      // Also provide a WhatsApp fallback prompt
      setTimeout(() => {
        if (confirm('Unable to open email client? Send over WhatsApp instead.')) {
          const waText = encodeURIComponent(`Hi, this is ${name || 'a client'}. Phone: ${phone}. ${message}`);
          window.open(`https://wa.me/918826600757?text=${waText}`, '_blank', 'noopener');
        }
      }, 800);
    });
  }

  // Hero carousel
  const setupCarousel = (root) => {
    const slidesWrap = root.querySelector('.carousel__slides');
    const slides = Array.from(root.querySelectorAll('.carousel__slide'));
    const btnPrev = root.querySelector('.carousel__control.prev');
    const btnNext = root.querySelector('.carousel__control.next');
    const dotsWrap = root.querySelector('.carousel__dots');
    let index = slides.findIndex(s => s.classList.contains('is-active'));
    if (index < 0) index = 0;
    let timer = null;
    const autoplay = root.getAttribute('data-autoplay') === 'true' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const interval = Number(root.getAttribute('data-interval')) || 6000;

    const renderDots = () => {
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const b = document.createElement('button');
        b.className = 'carousel__dot';
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', `Go to slide ${i + 1}`);
        if (i === index) b.setAttribute('aria-selected', 'true');
        b.addEventListener('click', () => go(i));
        dotsWrap.appendChild(b);
      });
    };

    const show = (i) => {
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      index = i;
      renderDots();
    };

    const next = () => show((index + 1) % slides.length);
    const prev = () => show((index - 1 + slides.length) % slides.length);
    const go = (i) => show((i + slides.length) % slides.length);

    btnNext?.addEventListener('click', next);
    btnPrev?.addEventListener('click', prev);

    // Keyboard navigation when focused
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { next(); }
      if (e.key === 'ArrowLeft') { prev(); }
    });

    // Pause on hover
    const pause = () => { if (timer) { clearInterval(timer); timer = null; } };
    const play = () => { if (!timer && autoplay) { timer = setInterval(next, interval); } };
    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', play);
    play();

    // Touch swipe
    let startX = null;
    slidesWrap.addEventListener('pointerdown', (e) => { startX = e.clientX; slidesWrap.setPointerCapture(e.pointerId); });
    slidesWrap.addEventListener('pointerup', (e) => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); }
      startX = null;
    });

    renderDots();
  };

  document.querySelectorAll('.carousel').forEach(setupCarousel);
});
