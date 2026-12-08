// Sends visitors to this page's thank-you page after a successful GHL form submit.
// GHL posts ['set-sticky-contacts', 'embedded_iframe_<frame-id>', '<frame-id>', '<location-id>', '<fingerprint>']
// from the form frame on success. Load, resize, error and contact-data messages are ignored.
// The supplied embed has no data-location-id, so the location is only compared when the iframe carries one.
(() => {
  'use strict';
  const THANK_YOU = new URL('thank-you.html', window.location.href).href;
  let redirected = false;

  window.addEventListener('message', event => {
    if (redirected || event.origin !== 'https://api.leadconnectorhq.com' || !Array.isArray(event.data)) return;
    const frame = [...document.querySelectorAll('iframe.ghl-form-frame')]
      .find(iframe => event.source === iframe.contentWindow);
    if (!frame || !frame.id || !frame.dataset.formId) return;

    const [action, storageKey, submittedFrameId, submittedLocationId, fingerprint] = event.data;
    if (action !== 'set-sticky-contacts' ||
        storageKey !== `embedded_iframe_${frame.id}` ||
        submittedFrameId !== frame.id ||
        typeof submittedLocationId !== 'string' || !submittedLocationId.trim() ||
        (frame.dataset.locationId && submittedLocationId !== frame.dataset.locationId) ||
        typeof fingerprint !== 'string' || !fingerprint.trim()) return;

    redirected = true;
    window.location.assign(THANK_YOU);
  });
})();
