// Go to this page's own thank-you.html only after GHL reports a successful submission
// from this exact form (hero or lower card). Load/resize messages are ignored.
// GHL posts ['set-sticky-contacts', 'embedded_iframe_<frameId>', '<frameId>', locationId, fingerprint].
(() => {
  'use strict';
  const formId = 'agtGNNajfHl19Ti4K6Hw';     // GHL form "Cerremic Coting - 499 - [Meta]"
  const locationId = 'u0zdecOvugwYiWUUOmTI';  // 719 Auto Customs GHL location
  let redirected = false;
  window.addEventListener('message', event => {
    if (redirected || event.origin !== 'https://api.leadconnectorhq.com' || !Array.isArray(event.data)) return;
    const frame = [...document.querySelectorAll('iframe.ghl-form-frame')].find(f => f.contentWindow === event.source);
    if (!frame || frame.dataset.formId !== formId) return;
    const [action, storageKey, frameId, submittedLocationId, fingerprint] = event.data;
    if (action !== 'set-sticky-contacts' || storageKey !== `embedded_iframe_${frame.id}` ||
        frameId !== frame.id || submittedLocationId !== locationId ||
        typeof fingerprint !== 'string' || !fingerprint.trim()) return;
    redirected = true;
    window.location.assign('thank-you.html');
  });
})();
