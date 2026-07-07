/* Header scroll state, mobile menu toggle, active link highlight. */
(function () {
  var header = document.querySelector('header');
  var toggle = document.querySelector('.nav-toggle');
  var root = document.documentElement;
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 24) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = root.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
      root.classList.toggle('is-locked', open);
    });

    document.querySelectorAll('.menu nav ul li a').forEach(function (link) {
      link.addEventListener('click', function () {
        root.classList.remove('nav-open');
        root.classList.remove('is-locked');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.menu nav ul li a').forEach(function (link) {
    var href = (link.getAttribute('href') || '').split('/').pop().toLowerCase();
    var isHome = here === '' || here === 'index.html';
    if (href === here || (isHome && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });
})();
