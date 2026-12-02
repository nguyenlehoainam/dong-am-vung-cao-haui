'use strict';
// Capture failures before the page's image elements are parsed, including lazy images.
const imageAttempts = new WeakMap();
function imageBase(src) { const url = new URL(src, document.baseURI); url.searchParams.delete('_image_retry'); return url.href; }
function clearImageError(img) {
  imageAttempts.get(img)?.button?.remove();
  imageAttempts.delete(img);
  img.classList.remove('image-unavailable');
}
document.addEventListener('load', event => {
  if (event.target instanceof HTMLImageElement) clearImageError(event.target);
}, true);
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  const base = imageBase(img.src);
  let state = imageAttempts.get(img);
  if (!state || state.base !== base) { state = { base, attempts: 0 }; imageAttempts.set(img, state); }
  if (state.attempts < 2) {
    const failedSrc = img.src;
    const attempt = ++state.attempts;
    setTimeout(() => {
      // Do not overwrite a different photo selected while this request was failing.
      if (!img.isConnected || img.src !== failedSrc) return;
      const url = new URL(base); url.searchParams.set('_image_retry', String(attempt)); img.src = url.href;
    }, attempt * 600);
    return;
  }
  img.classList.add('image-unavailable');
  if (state.button?.isConnected) return;
  const retry = () => {
    state.attempts = 0;
    const url = new URL(base); url.searchParams.set('_image_retry', String(Date.now())); img.src = url.href;
    state.button?.remove();
  };
  if (img.parentElement.matches('button, a')) {
    img.parentElement.addEventListener('click', retry, { once: true });
    return;
  }
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'image-retry'; button.textContent = 'Tải lại ảnh';
  button.setAttribute('aria-label', 'Tải lại ảnh: ' + (img.alt || 'Hình ảnh chương trình'));
  button.addEventListener('click', retry);
  state.button = button;
  img.parentElement.append(button);
}, true);
