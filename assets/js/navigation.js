/**
 * Rachhadiya Industries — Navigation & Scroll Behavior
 */
(function () {
  'use strict';

  var navbar = document.querySelector('.ri-navbar');
  var navLinks = document.querySelectorAll('.ri-navbar .nav-link');
  var navCollapse = document.getElementById('riNavbarNav');
  var backToTopBtn = document.getElementById('ri-back-to-top');

  function updateNavbarScroll() {
    if (!navbar) {
      return;
    }
    if (window.scrollY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  // Close mobile menu when a navigation link is clicked
  if (navCollapse && window.bootstrap && window.bootstrap.Collapse) {
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapse.classList.contains('show')) {
          var bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
          bsCollapse.hide();
        }
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function (event) {
      event.preventDefault();
      var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    });
  }
})();
