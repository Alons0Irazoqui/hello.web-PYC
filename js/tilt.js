/* Subtle 3D tilt on [data-tilt] elements, following the cursor. Desktop only. */
(function () {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  var MAX_DEG = 7;

  document.addEventListener('mousemove', handleGlobal, { passive: true });

  function handleGlobal() { /* noop: per-card listeners below are sufficient */ }

  function bind(card) {
    var rect = null;
    card.addEventListener('mouseenter', function () {
      rect = card.getBoundingClientRect();
    });
    card.addEventListener('mousemove', function (e) {
      if (!rect) rect = card.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width;
      var py = (e.clientY - rect.top) / rect.height;
      var rx = (py - 0.5) * -MAX_DEG * 2;
      var ry = (px - 0.5) * MAX_DEG * 2;
      card.style.transform =
        'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-6px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
      rect = null;
    });
  }

  document.querySelectorAll('[data-tilt]').forEach(bind);

  window.PYC = window.PYC || {};
  window.PYC.bindTilt = function (el) { bind(el); };
})();
