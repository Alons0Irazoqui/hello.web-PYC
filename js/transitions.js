/* Curtain wipe on internal navigation so page changes feel like one product
   instead of a hard reload. The entering page's own preloader completes it. */
(function () {
  var curtain = document.querySelector('.page-transition');
  if (!curtain) return;

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a');
    if (!link) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;

    var href = link.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;

    var url;
    try {
      url = new URL(link.href, location.href);
    } catch (err) {
      return;
    }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;

    e.preventDefault();
    curtain.classList.add('is-active');
    setTimeout(function () {
      location.href = link.href;
    }, 480);
  });

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) curtain.classList.remove('is-active');
  });
})();
