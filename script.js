/* Portfolio interactions: nav scroll state, scroll progress, mobile menu, reveal animations */

(() => {
  'use strict';

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky-nav scroll style + scroll progress strip
  const nav = document.getElementById('nav');
  const progress = document.getElementById('scrollProgress');

  const onScroll = () => {
    const y = window.scrollY;
    if (nav) {
      if (y > 8) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
    if (progress) {
      const max = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      const pct = Math.min(100, Math.max(0, (y / max) * 100));
      progress.style.width = pct + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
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
    '.section-head, .skill-card, .project-card, .edu-card, .contact-card, .timeline-card, .stat, .about-card, .about-text'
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
