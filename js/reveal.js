/* Scroll-reveal via IntersectionObserver. Elements with [data-reveal] fade/
   slide into view once; [data-reveal-group] wrappers auto-stagger children. */
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    var children = group.querySelectorAll('[data-reveal]');
    children.forEach(function (child, i) {
      child.style.setProperty('--d', i);
    });
  });

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (item) { item.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );

  items.forEach(function (item) { observer.observe(item); });

  // Allow late-injected content (rendered grids) to opt in.
  window.PYC = window.PYC || {};
  window.PYC.observeReveal = function (el) { observer.observe(el); };
})();
