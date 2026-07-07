/* Portfolio masonry grid: data-driven render, progressive reveal ("Cargar
   más"), and lightbox wiring. Keeps the 90+ line static markup out of HTML. */
(function () {
  var grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  var FILES = [
    '20240803_170444.jpg', '20240803_173743.jpg', '20240830_202418.jpg', '20240830_202450.jpg',
    'IMG_20201119_024740088_HDR.jpg', 'IMG_20210106_140734832.jpg', 'IMG_20210106_140754583.jpg',
    'IMG_20210106_141043054.jpg', 'IMG_20210305_175641.jpg', 'IMG_20211026_150406.jpg',
    'IMG_20211120_142053.jpg', 'IMG_20211202_150811.jpg', 'IMG_20211222_121011.jpg',
    'IMG_20211222_121017.jpg', 'IMG_20220122_130452.jpg', 'IMG_20220122_132130.jpg',
    'IMG_20220202_154914.jpg', 'IMG_20220202_154940.jpg', 'IMG_20220314_155141.jpg',
    'IMG_20220314_155152.jpg', 'IMG_20220314_155340.jpg', 'IMG_20220315_174818~2.jpg',
    'IMG_20220324_133921.jpg', 'IMG_20220324_133933.jpg', 'IMG_20220329_125303.jpg',
    'IMG_20220423_143010.jpg', 'IMG_20220423_143017.jpg', 'IMG_20220430_200148.jpg',
    'IMG_20220519_180414.jpg', 'IMG_20220519_180429.jpg', 'IMG_20220728_125242.jpg',
    'IMG_20220728_125540.jpg', 'IMG_20220728_125549.jpg', 'IMG_20220826_155317.jpg',
    'IMG_20220826_155330.jpg', 'IMG_20220910_203336.jpg', 'IMG_20220910_203404.jpg',
    'IMG_20221018_182033.jpg', 'img-1.jpg', 'img-2.jpg', 'img-3.jpg', 'img-4.jpg', 'img-5.jpg'
  ];

  var BASE = '../img/img_portafolio/';
  var items = FILES.map(function (file, i) {
    return { src: BASE + file, alt: 'Proyecto de marmolería ' + (i + 1) };
  });

  var BATCH = 12;
  var shown = 0;
  var loadMoreBtn = document.getElementById('portfolio-load-more');
  var countEl = document.getElementById('portfolio-count');

  function openAt(index) {
    window.PYC.lightbox.open(items, index);
  }

  function renderBatch() {
    var next = Math.min(shown + BATCH, items.length);
    var frag = document.createDocumentFragment();

    for (var i = shown; i < next; i++) {
      (function (item, index) {
        var fig = document.createElement('figure');
        fig.className = 'grid-item';
        fig.setAttribute('data-reveal', 'up');

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'grid-item-btn';
        btn.setAttribute('aria-label', 'Ampliar ' + item.alt);
        btn.addEventListener('click', function () { openAt(index); });

        var img = document.createElement('img');
        img.loading = 'lazy';
        img.src = item.src;
        img.alt = item.alt;
        img.addEventListener('load', function () { img.classList.add('is-loaded'); });

        var overlay = document.createElement('span');
        overlay.className = 'grid-item-overlay';
        overlay.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg>';

        btn.appendChild(img);
        btn.appendChild(overlay);
        fig.appendChild(btn);
        frag.appendChild(fig);

        if (window.PYC && window.PYC.observeReveal) window.PYC.observeReveal(fig);
      })(items[i], i);
    }

    grid.appendChild(frag);
    shown = next;

    if (countEl) countEl.textContent = 'Mostrando ' + shown + ' de ' + items.length + ' proyectos';
    if (loadMoreBtn) loadMoreBtn.style.display = shown >= items.length ? 'none' : '';
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', renderBatch);
  }

  renderBatch();
})();
