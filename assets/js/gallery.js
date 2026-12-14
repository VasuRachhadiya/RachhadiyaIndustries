/**
 * Rachhadiya Industries — Accessible Manufacturing Gallery Lightbox
 */
(function () {
  'use strict';

  var galleryTriggers = document.querySelectorAll('[data-gallery-item]');
  var lightbox = document.getElementById('ri-lightbox');
  var lightboxImg = document.getElementById('ri-lightbox-img');
  var lightboxTitle = document.getElementById('ri-lightbox-title');
  var lightboxDesc = document.getElementById('ri-lightbox-desc');
  var closeBtn = document.getElementById('ri-lightbox-close');
  var lastFocusedElement = null;

  if (!galleryTriggers.length || !lightbox || !lightboxImg) {
    return;
  }

  function openLightbox(trigger) {
    var img = trigger.querySelector('img');
    var title = trigger.getAttribute('data-gallery-title') || '';
    var desc = trigger.getAttribute('data-gallery-desc') || '';

    if (!img) {
      return;
    }

    lastFocusedElement = document.activeElement;
    lightboxImg.setAttribute('src', img.getAttribute('src') || '');
    lightboxImg.setAttribute('alt', img.getAttribute('alt') || title);

    if (lightboxTitle) {
      lightboxTitle.textContent = title;
    }
    if (lightboxDesc) {
      lightboxDesc.textContent = desc;
    }

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  galleryTriggers.forEach(function (item) {
    item.addEventListener('click', function () {
      openLightbox(item);
    });
    item.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
})();
