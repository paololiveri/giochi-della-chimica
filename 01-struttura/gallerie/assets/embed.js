/* Inserire dopo l'iframe data-gdc-gallery; non richiede librerie esterne. */
(() => {
  'use strict';
  if (window.__gdcEmbedLoaded) return;
  window.__gdcEmbedLoaded = true;
  const assets = new URL('.', document.currentScript.src);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('viewer.css', assets).href;
  document.head.append(css);
  const ready = new Promise((resolve, reject) => {
    if (window.GdCViewer) return resolve();
    const script = document.createElement('script');
    script.src = new URL('viewer.js', assets).href;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  let viewer;
  const frames = () => Array.from(document.querySelectorAll('iframe[data-gdc-gallery]'));
  const hello = frame => ready.then(() => {
    frame.contentWindow.postMessage({type: 'gdc-host-ready'}, new URL(frame.src).origin);
  }).catch(() => { /* Rimane disponibile il visualizzatore interno all'iframe. */ });
  frames().forEach(frame => {
    frame.addEventListener('load', () => hello(frame));
    hello(frame);
  });
  window.addEventListener('message', event => {
    const frame = frames().find(candidate => candidate.contentWindow === event.source && new URL(candidate.src).origin === event.origin);
    if (!frame) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'gdc-gallery-ready') hello(frame);
    if (data.type === 'gdc-gallery-height' && Number.isFinite(data.height) && data.height > 0 && data.height < 100000) {
      frame.style.height = Math.ceil(data.height) + 'px';
    }
    if (data.type !== 'gdc-gallery-open' || !Array.isArray(data.images) || !data.images.length || data.images.length > 5000) return;
    const photoRoot = new URL('photos/', frame.src).href;
    if (!data.images.every(src => {
      try {
        const url = new URL(src);
        return url.href.startsWith(photoRoot) && /\.(webp|jpe?g|png)$/i.test(url.pathname) && !url.search && !url.hash;
      } catch { return false; }
    })) return;
    if (!Number.isInteger(data.index) || data.index < 0 || data.index >= data.images.length) return;
    ready.then(() => {
      viewer ||= window.GdCViewer();
      viewer.open(data.images, data.index, frame);
    });
  });
})();
