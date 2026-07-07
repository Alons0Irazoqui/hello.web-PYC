/* Loading screen shown on every page entry. Minimum display time keeps the
   brand moment intentional instead of a real "waiting for resources" bar. */
(function () {
  var root = document.documentElement;
  var MIN_MS = 1400;
  var start = performance.now();
  var pctEl = document.querySelector('.preloader-pct .num');
  var markEl = document.querySelector('.preloader-mark');

  if (markEl) {
    var text = markEl.textContent;
    markEl.textContent = '';
    text.split('').forEach(function (ch, i) {
      var span = document.createElement('span');
      span.textContent = ch === ' ' ? ' ' : ch;
      span.style.animationDelay = (i * 35) + 'ms';
      markEl.appendChild(span);
    });
  }

  if (pctEl) {
    var t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1300, 1);
      pctEl.textContent = String(Math.floor(p * 100)).padStart(3, '0');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function reveal() {
    var elapsed = performance.now() - start;
    var wait = Math.max(0, MIN_MS - elapsed);
    setTimeout(function () {
      root.classList.add('is-loaded');
      root.classList.remove('is-locked');
      document.dispatchEvent(new CustomEvent('pyc:preloaded'));
    }, wait);
  }

  if (document.readyState === 'complete') {
    reveal();
  } else {
    window.addEventListener('load', reveal);
    // Safety net in case 'load' stalls on a slow asset.
    setTimeout(reveal, 3200);
  }
})();
