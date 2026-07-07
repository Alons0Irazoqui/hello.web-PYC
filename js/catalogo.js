/* Catalog grid: data-driven render + category filter + live search.
   Keeps ~94 hand-written cards out of the HTML and adds filtering the
   original static Bootstrap grid never had. */
(function () {
  var grid = document.getElementById('catalog-grid');
  if (!grid) return;

  var GROUPS = [
    {
      cat: 'marmol', label: 'Mármol', folder: 'Marmoles',
      files: [
        'beige-arena-pb.jpg', 'beige-maya-pb.jpg', 'blanco-cystal-pb.jpg', 'blanco-perla-pb.jpg',
        'blanco-veneciano-pb.jpg', 'cafe-penuela-pb.jpg', 'cafe-tabaco-pb.jpg', 'carrara.jpg',
        'crema-cordoba-pb.jpg', 'crema-desierto-nacional.jpg', 'crema-nacional-pb.jpg', 'crema-sahara-pb.jpg',
        'dorado-tepeji-nacional.jpg', 'marmol-negro-queretaro-pm.jpg', 'negro-monterrey.jpg', 'santo-tomas.jpg',
        'serpentino.jpg', 'travertino-fiorito.jpg', 'travertino-ivory.jpg', 'travertino-jalapa.jpg',
        'travertino-oro.jpg', 'travertino-peach.jpg', 'travertino-puebla.jpg', 'travertino-rojo.jpg'
      ]
    },
    {
      cat: 'granito', label: 'Granito', folder: 'Granitos',
      files: [
        'ala-mosca-azul.jpg', 'baltic-brown-1.jpg', 'blanco-dallas.jpg', 'capuchino.jpg', 'ebony-crystal.jpg',
        'Grisal.jpeg', 'Gris_mondariz.jpg', 'gris_oxford.jpg', 'juparana-santa-cecilia-1.jpg',
        'Negro _Galaxy.jpg', 'Negro_AbsolutoIndia.jpg', 'rosa_porrino_.jpg', 'SanGabriel.jpg',
        'verde.ubatuba.jpg', 'viscount-white.jpg', 'white_pearl.jpg'
      ]
    },
    {
      cat: 'cuarzo', label: 'Cuarzo', folder: 'Cuarzos',
      files: [
        'aluminio-andromeda.jpg', 'balance-frost.jpg', 'balance-marengo.jpg', 'balance-platinum.jpg',
        'bengala.jpg', 'bianchissimo.jpg', 'blanco-andromeda.jpg', 'blanco-cancun.jpg', 'capuchino.jpg',
        'carra-estatuario.jpg', 'carrara-perlado.jpg', 'cebada.jpg', 'cedra-cm.jpg', 'ceniza.jpg',
        'cirrus-white.jpg', 'cocoa.jpg', 'concreto.jpg', 'cordoba.jpg', 'desierto-cm.jpg', 'dessert.jpg',
        'draft-grey.jpg', 'draft-white.jpg', 'eco-beige.jpg', 'eco-grey.jpg', 'eco-white.jpg',
        'everest-mate.jpg', 'expresso.jpg', 'humo.jpg', 'imperial.jpg', 'iron.jpg', 'luminous-black.jpg',
        'luna.jpg', 'marino-andromeda.jpg', 'marron-andromeda.jpg', 'moka.jpg', 'nebia.jpg',
        'negro-andromeda.jpg', 'negrointenso-cm.jpg', 'nevado.jpg', 'new-beige-arena.jpg', 'nocturno.jpg',
        'perla-negra.jpg', 'pewter.jpg', 'portobello.jpg', 'pulpo.jpg', 'rojo-andromeda.jpg', 'rojo-grana.jpg',
        'selva-negra.jpg', 'silver.jpg', 'storm.jpg', 'taxco.jpg', 'urbangrey-cm.jpg', 'vulcano-cm.jpg',
        'zerrenia.jpg'
      ]
    }
  ];

  var NAME_OVERRIDES = { SanGabriel: 'San Gabriel' };

  function formatName(file) {
    var base = file.replace(/\.[^.]+$/, '');
    if (NAME_OVERRIDES[base]) return NAME_OVERRIDES[base];
    return base
      .split(/[-_ .]+/)
      .filter(Boolean)
      .map(function (w) {
        if (w.length <= 3 && /^[a-zA-Z]+$/.test(w)) return w.toUpperCase();
        return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
      })
      .join(' ');
  }

  var ITEMS = [];
  GROUPS.forEach(function (group) {
    group.files.forEach(function (file) {
      ITEMS.push({
        cat: group.cat,
        label: group.label,
        src: '../img_materiales/' + group.folder + '/' + file,
        name: formatName(file)
      });
    });
  });

  var chips = document.querySelectorAll('.chip[data-filter]');
  var searchInput = document.getElementById('catalog-search');
  var countEl = document.getElementById('catalog-count');
  var emptyState = document.getElementById('catalog-empty');

  var activeFilter = 'all';
  var query = '';
  var cardEls = [];

  function buildCards() {
    var frag = document.createDocumentFragment();
    ITEMS.forEach(function (item, index) {
      var card = document.createElement('article');
      card.className = 'swatch-card';
      card.setAttribute('data-cat', item.cat);
      card.setAttribute('data-name', item.name.toLowerCase());
      card.setAttribute('data-reveal', 'up');
      card.style.setProperty('--d', index % 12);

      var media = document.createElement('button');
      media.type = 'button';
      media.className = 'swatch-media';
      media.setAttribute('aria-label', 'Ampliar ' + item.name);

      var img = document.createElement('img');
      img.loading = 'lazy';
      img.src = item.src;
      img.alt = item.label + ' ' + item.name;
      img.addEventListener('load', function () { img.classList.add('is-loaded'); });

      var tag = document.createElement('span');
      tag.className = 'swatch-tag';
      tag.textContent = item.label;

      media.appendChild(img);
      media.appendChild(tag);
      media.addEventListener('click', function () {
        var list = ITEMS.map(function (it) { return { src: it.src, alt: it.label + ' ' + it.name }; });
        window.PYC.lightbox.open(list, index);
      });

      var name = document.createElement('h3');
      name.className = 'swatch-name';
      name.textContent = item.name;

      card.appendChild(media);
      card.appendChild(name);
      frag.appendChild(card);
      cardEls.push(card);

      if (window.PYC && window.PYC.observeReveal) window.PYC.observeReveal(card);
      if (window.PYC && window.PYC.bindTilt) window.PYC.bindTilt(media);
    });
    grid.appendChild(frag);
  }

  function applyFilters() {
    var visible = 0;
    cardEls.forEach(function (card) {
      var matchesCat = activeFilter === 'all' || card.getAttribute('data-cat') === activeFilter;
      var matchesQuery = !query || card.getAttribute('data-name').indexOf(query) !== -1;
      var show = matchesCat && matchesQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    if (countEl) countEl.textContent = 'Mostrando ' + visible + ' de ' + ITEMS.length + ' materiales';
    if (emptyState) emptyState.classList.toggle('is-visible', visible === 0);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      activeFilter = chip.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      query = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  buildCards();

  var hash = location.hash.replace('#', '');
  var presetChip = hash && document.querySelector('.chip[data-filter="' + hash + '"]');
  if (presetChip) presetChip.click();
  else applyFilters();
})();
