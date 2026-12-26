/* Visualizzatore condiviso tra la galleria e la pagina che la incorpora. */
(() => {
  'use strict';
  if (window.GdCViewer) return;
  const icons = {close: '×', prev: '‹', next: '›'};
  window.GdCViewer = function createViewer() {
    const dialog = document.createElement('dialog');
    dialog.className = 'gdc-viewer';
    dialog.setAttribute('aria-label', 'Fotografia ingrandita');
    const image = document.createElement('img');
    image.className = 'gdc-viewer-image';
    image.alt = '';
    image.draggable = false;
    const status = document.createElement('span');
    status.className = 'gdc-sr-only';
    status.setAttribute('aria-live', 'polite');
    const button = (kind, label) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'gdc-control gdc-' + kind;
      el.setAttribute('aria-label', label);
      const symbol = document.createElement('span');
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = icons[kind];
      el.append(symbol);
      return el;
    };
    const close = button('close', 'Chiudi');
    const prev = button('prev', 'Fotografia precedente');
    const next = button('next', 'Fotografia successiva');
    dialog.append(close, prev, image, next, status);
    document.body.append(dialog);
    let items = [], current = 0, trigger, oldOverflow, oldBodyOverflow;
    let touchStart = null;
    const render = (index) => {
      current = (index + items.length) % items.length;
      image.src = items[current];
      status.textContent = `Fotografia ${current + 1} di ${items.length}`;
      prev.hidden = next.hidden = items.length < 2;
      if (items.length > 1) {
        [1, -1].forEach(step => { const cache = new Image(); cache.src = items[(current + step + items.length) % items.length]; });
      }
    };
    close.addEventListener('click', () => dialog.close());
    prev.addEventListener('click', () => render(current - 1));
    next.addEventListener('click', () => render(current + 1));
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        render(current + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    dialog.addEventListener('touchstart', event => {
      if (event.touches.length === 1) touchStart = [event.touches[0].clientX, event.touches[0].clientY];
      else touchStart = null;
    }, {passive: true});
    dialog.addEventListener('touchend', event => {
      if (!touchStart || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - touchStart[0];
      const dy = event.changedTouches[0].clientY - touchStart[1];
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) render(current + (dx < 0 ? 1 : -1));
      touchStart = null;
    }, {passive: true});
    dialog.addEventListener('close', () => {
      document.documentElement.style.overflow = oldOverflow;
      document.body.style.overflow = oldBodyOverflow;
      image.removeAttribute('src');
      if (trigger && trigger.isConnected) trigger.focus({preventScroll: true});
    });
    return {
      open(urls, index = 0, opener = document.activeElement) {
        if (!Array.isArray(urls) || !urls.length) return;
        items = urls;
        trigger = opener;
        render(Math.min(Math.max(0, index), items.length - 1));
        if (!dialog.open) {
          oldOverflow = document.documentElement.style.overflow;
          oldBodyOverflow = document.body.style.overflow;
          dialog.showModal();
          document.documentElement.style.overflow = 'hidden';
          document.body.style.overflow = 'hidden';
        }
        close.focus({preventScroll: true});
      }
    };
  };
})();
