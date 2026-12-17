(() => {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const video = document.querySelector('.hero-video');
  const form = document.querySelector('#quote-form');
  const status = document.querySelector('.form-status');

  // Sticky header treatment.
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 30);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation.
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // Video fallback: if the supplied video is missing, the CSS poster image remains visible.
  if (video) {
    video.addEventListener('error', () => video.classList.add('video-unavailable'));
    video.play().catch(() => { /* Autoplay can be blocked; poster remains as fallback. */ });
  }

  // Reveal sections as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    '.intro-heading, .service-card, .product-copy, .product-visual, .section-heading-row, .project-tile, .about-copy, .contact-intro, .quote-form'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // Subtle pointer parallax on the hero graphic overlay (desktop only).
  const hero = document.querySelector('.hero');
  const heroGrid = document.querySelector('.hero-grid');
  if (hero && heroGrid && window.matchMedia('(pointer:fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroGrid.style.transform = `translate(${x * -10}px, ${y * -8}px)`;
    });
    hero.addEventListener('pointerleave', () => heroGrid.style.transform = 'translate(0,0)');
  }

  // Demo enquiry: validate fields and open a pre-addressed email draft.
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Website enquiry — ${data.get('service')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`
    );
    status.textContent = 'Opening your email app with the enquiry details…';
    window.location.href = `mailto:info@turfitupsa.co.za?subject=${subject}&body=${body}`;
  });

  document.querySelector('#year').textContent = new Date().getFullYear();
})();
