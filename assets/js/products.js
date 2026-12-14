/**
 * Rachhadiya Industries — Product Catalogue Filtering
 */
(function () {
  'use strict';

  var filterButtons = document.querySelectorAll('[data-product-filter]');
  var productCards = document.querySelectorAll('[data-product-category]');
  var countEl = document.getElementById('ri-product-count');

  if (!filterButtons.length || !productCards.length) {
    return;
  }

  function applyFilter(category) {
    var visibleCount = 0;

    productCards.forEach(function (card) {
      var cardCat = card.getAttribute('data-product-category');
      var matches = category === 'all' || cardCat === category;
      if (matches) {
        card.classList.remove('d-none');
        visibleCount += 1;
      } else {
        card.classList.add('d-none');
      }
    });

    if (countEl) {
      countEl.textContent = 'Showing ' + visibleCount + (visibleCount === 1 ? ' representative item' : ' representative items');
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetCat = btn.getAttribute('data-product-filter') || 'all';

      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(targetCat);
    });
  });

  applyFilter('all');
})();
