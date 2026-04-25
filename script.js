/* Portfolio interactions: nav scroll state, mobile menu, reveal animations */

(() => {
  'use strict';

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky-nav scroll style
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const closeMenu = () => {
    toggle?.classList.remove('open');
    links?.classList.remove('open');
  };
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links?.classList.toggle('open');
  });
  links?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  // Reveal-on-scroll
  const candidates = document.querySelectorAll(
    '.section, .skill-card, .project-card, .edu-card, .contact-card, .timeline-item, .stat'
  );
  candidates.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    candidates.forEach((el) => io.observe(el));
  } else {
    candidates.forEach((el) => el.classList.add('visible'));
  }
})();
