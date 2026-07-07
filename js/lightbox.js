/* Generic image lightbox. Usage: PYC.lightbox.open([{src, alt}, ...], index) */
(function () {
  var root, imgEl, captionEl, countEl;
  var state = { list: [], index: 0 };

  function build() {
    root = document.createElement('div');
    root.className = 'lightbox';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Cerrar">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '</button>' +
      '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Anterior">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 6l-6 6 6 6"/></svg>' +
      '</button>' +
      '<button type="button" class="lightbox-nav lightbox-next" aria-label="Siguiente">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 6l6 6-6 6"/></svg>' +
      '</button>' +
      '<figure class="lightbox-figure"><img alt=""><figcaption class="lightbox-caption"></figcaption></figure>' +
      '<div class="lightbox-count"></div>';
    document.body.appendChild(root);

    imgEl = root.querySelector('img');
    captionEl = root.querySelector('.lightbox-caption');
    countEl = root.querySelector('.lightbox-count');

    root.querySelector('.lightbox-close').addEventListener('click', close);
    root.querySelector('.lightbox-prev').addEventListener('click', function () { show(state.index - 1); });
    root.querySelector('.lightbox-next').addEventListener('click', function () { show(state.index + 1); });
    root.addEventListener('click', function (e) { if (e.target === root) close(); });

    document.addEventListener('keydown', function (e) {
      if (!root.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(state.index - 1);
      if (e.key === 'ArrowRight') show(state.index + 1);
    });
  }

  function show(i) {
    var len = state.list.length;
    if (!len) return;
    state.index = ((i % len) + len) % len;
    var item = state.list[state.index];
    imgEl.src = item.src;
    imgEl.alt = item.alt || '';
    captionEl.textContent = item.alt || '';
    countEl.textContent = (state.index + 1) + ' / ' + len;
    var multi = len > 1;
    root.querySelector('.lightbox-prev').style.display = multi ? '' : 'none';
    root.querySelector('.lightbox-next').style.display = multi ? '' : 'none';
    countEl.style.display = multi ? '' : 'none';
  }

  function open(list, index) {
    if (!root) build();
    state.list = list || [];
    show(index || 0);
    root.classList.add('is-open');
    document.documentElement.classList.add('is-locked');
  }

  function close() {
    if (!root) return;
    root.classList.remove('is-open');
    document.documentElement.classList.remove('is-locked');
  }

  window.PYC = window.PYC || {};
  window.PYC.lightbox = { open: open, close: close };
})();
