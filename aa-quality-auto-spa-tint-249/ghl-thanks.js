// GHL emits this frame-specific message after a successful form submission.
// Its separate contact-data, load, resize and error messages are not success.
(() => {
  'use strict';
  const formId = 'egn94NzYW422dhzBVdoP';
  const locationId = 'TXxNV98lwcFda3M2Qeuo';
  let redirected = false;

  window.addEventListener('message', event => {
    if (redirected || event.origin !== 'https://api.leadconnectorhq.com' || !Array.isArray(event.data)) return;
    const frame = [...document.querySelectorAll('iframe.ghl-form-frame')]
      .find(iframe => event.source === iframe.contentWindow && iframe.dataset.formId === formId);
    if (!frame || !frame.id) return;

    const [action, storageKey, submittedFrameId, submittedLocationId, fingerprint] = event.data;
    if (action !== 'set-sticky-contacts' ||
        storageKey !== `embedded_iframe_${frame.id}` ||
        submittedFrameId !== frame.id ||
        submittedLocationId !== locationId ||
        typeof fingerprint !== 'string' || !fingerprint.trim()) return;

    redirected = true;
    // Shared, offer-free A&A thank-you page (aaquality.getkoup.com/thank-you.html, served by the $299 project).
    window.location.assign('https://aaquality.getkoup.com/thank-you.html');
  });
})();
