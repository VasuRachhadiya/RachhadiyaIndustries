/**
 * Rachhadiya Industries — Core UI & Reveal Observer
 */
(function () {
  'use strict';

  // Update copyright year dynamically
  var yearNodes = document.querySelectorAll('[data-current-year]');
  var currentYear = String(new Date().getFullYear());
  yearNodes.forEach(function (node) {
    node.textContent = currentYear;
  });

  // Scroll-reveal using IntersectionObserver
  var revealItems = document.querySelectorAll('[data-reveal]');
  if (!revealItems.length) {
    return;
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('is-revealed');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  revealItems.forEach(function (el) {
    observer.observe(el);
  });
})();
