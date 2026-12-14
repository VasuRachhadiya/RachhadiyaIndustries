/**
 * Rachhadiya Industries — Loading Screen Controller
 * Ensures a brief, refined brand reveal (~1.3s max) with zero infinite blocking.
 */
(function () {
  'use strict';

  var loader = document.getElementById('ri-loader');
  if (!loader) {
    return;
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var startTime = Date.now();
  var minDisplayMs = reducedMotion ? 100 : 950;
  var maxFallbackMs = reducedMotion ? 300 : 1550;
  var dismissed = false;

  function hideLoader() {
    if (dismissed) {
      return;
    }
    dismissed = true;
    loader.classList.add('is-hidden');
    loader.setAttribute('aria-hidden', 'true');
    window.setTimeout(function () {
      if (loader.parentNode) {
        loader.parentNode.removeChild(loader);
      }
    }, 500);
  }

  function scheduleHide() {
    var elapsed = Date.now() - startTime;
    var remaining = Math.max(0, minDisplayMs - elapsed);
    window.setTimeout(hideLoader, remaining);
  }

  if (document.readyState === 'complete') {
    scheduleHide();
  } else {
    window.addEventListener('load', scheduleHide, { once: true });
  }

  // Hard ceiling so loading failures or slow assets never block content
  window.setTimeout(hideLoader, maxFallbackMs);
})();
