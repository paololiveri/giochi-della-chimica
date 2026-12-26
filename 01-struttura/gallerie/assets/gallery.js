(() => {
  'use strict';
  const gallery = document.querySelector('.restauro-gallery');
  if (!gallery) return;
  const links = Array.from(gallery.querySelectorAll('a[href]'));
  const photos = links.map(link => link.href);
  let hostOrigin = null;
  let viewer;
  let frameRequest;
  function sendHeight() {
    if (!hostOrigin) return;
    cancelAnimationFrame(frameRequest);
    frameRequest = requestAnimationFrame(() => {
      const height = Math.ceil(gallery.getBoundingClientRect().bottom + scrollY + 15);
      parent.postMessage({type: 'gdc-gallery-height', height}, hostOrigin);
    });
  }
  window.addEventListener('message', event => {
    if (parent === window || event.source !== parent || !/^https?:\/\//.test(event.origin)) return;
    if (event.data?.type !== 'gdc-host-ready') return;
    if (document.referrer && new URL(document.referrer).origin !== event.origin) return;
    hostOrigin = event.origin;
    sendHeight();
  });
  if (parent !== window) parent.postMessage({type: 'gdc-gallery-ready'}, '*');
  new ResizeObserver(sendHeight).observe(gallery);
  window.addEventListener('load', sendHeight);
  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      if (!hostOrigin && !window.GdCViewer) return;
      event.preventDefault();
      if (hostOrigin) {
        parent.postMessage({type: 'gdc-gallery-open', images: photos, index}, hostOrigin);
      } else {
        viewer ||= window.GdCViewer();
        viewer.open(photos, index, link);
      }
    });
  });
})();
