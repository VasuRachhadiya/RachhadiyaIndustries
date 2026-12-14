/**
 * Rachhadiya Industries — Optional Procedural Three.js Hero Background
 * - Lazy-loaded from local MIT-licensed Three.js bundle
 * - Automatically disabled on reduced-motion, low-power/mobile devices, or when WebGL is unavailable
 * - Pauses rendering when off-screen or when browser tab is hidden
 */
(function () {
  'use strict';

  var container = document.getElementById('hero-canvas-container');
  if (!container) {
    return;
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobileOrSmall = window.innerWidth < 768;
  var lowPowerCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

  if (reducedMotion || isMobileOrSmall || lowPowerCpu) {
    return;
  }

  function supportsWebGL() {
    try {
      var canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (err) {
      return false;
    }
  }

  if (!supportsWebGL()) {
    return;
  }

  var isVisible = true;
  var rafId = null;

  async function initThreeScene() {
    try {
      var THREE = await import('../vendor/three/three.module.js');

      var width = container.clientWidth || window.innerWidth;
      var height = container.clientHeight || window.innerHeight;

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.4, 7.5);

      var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      // Subtle procedural steel-rod & precision ring geometry
      var group = new THREE.Group();
      group.position.set(2.2, 0, 0);

      var rodGeo = new THREE.CylinderGeometry(0.95, 0.95, 3.2, 24, 1, true);
      var rodEdges = new THREE.EdgesGeometry(rodGeo);
      var rodMat = new THREE.LineBasicMaterial({
        color: 0x1e88ff,
        transparent: true,
        opacity: 0.24
      });
      var rodWire = new THREE.LineSegments(rodEdges, rodMat);
      rodWire.rotation.z = Math.PI / 5;
      group.add(rodWire);

      var ringGeo = new THREE.TorusGeometry(1.75, 0.015, 8, 64);
      var ringMat = new THREE.MeshBasicMaterial({
        color: 0xd9d9d9,
        transparent: true,
        opacity: 0.16
      });
      var ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.6;
      group.add(ringMesh);

      scene.add(group);

      function renderFrame() {
        if (!isVisible || document.hidden) {
          rafId = null;
          return;
        }
        group.rotation.y += 0.0022;
        ringMesh.rotation.z -= 0.0014;
        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(renderFrame);
      }

      function startLoop() {
        if (rafId === null && isVisible && !document.hidden) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      }

      function stopLoop() {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              startLoop();
            } else {
              stopLoop();
            }
          });
        }, { threshold: 0.05 });
        obs.observe(container);
      }

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          stopLoop();
        } else {
          startLoop();
        }
      });

      window.addEventListener('resize', function () {
        var w = container.clientWidth || window.innerWidth;
        var h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });

      startLoop();
    } catch (err) {
      // Static CSS/image fallback remains active if WebGL/module load fails
    }
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(initThreeScene, { timeout: 1800 });
  } else {
    window.setTimeout(initThreeScene, 400);
  }
})();
