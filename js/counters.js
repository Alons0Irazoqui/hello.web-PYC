/* Number count-up for elements like <span class="num" data-counter="15">0</span>. */
(function () {
  var counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  function animate(el) {
    var target = parseFloat(el.getAttribute('data-counter')) || 0;
    var dur = 1500;
    var t0 = null;

    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.floor(eased * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animate);
    return;
  }

  var obs = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach(function (c) { obs.observe(c); });
})();
