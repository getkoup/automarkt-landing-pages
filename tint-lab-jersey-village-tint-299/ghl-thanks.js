// Open thank-you.html only after GHL confirms a successful submission from this page's form.
(() => {
  'use strict';
  const formId = 'IQdgUFxAtHqdyiT1aL9z';      // Nano Ceramic Tint - 299 [ Meta ]
  const locationId = 'pxdhJJfDvMjUfbPgeNBe';  // Tint Lab Jersey Village GHL location
  let redirected = false;

  window.addEventListener('message', event => {
    if (redirected || event.origin !== 'https://api.leadconnectorhq.com' ||
        !Array.isArray(event.data)) return;
    // The form is embedded twice (hero and lower card); accept either frame.
    const frame = [...document.querySelectorAll('iframe.ghl-form-frame')]
      .find(candidate => candidate.contentWindow === event.source);
    if (!frame || frame.dataset.formId !== formId) return;

    const [action, storageKey, frameId, submittedLocationId, fingerprint] = event.data;
    if (action !== 'set-sticky-contacts' ||
        storageKey !== `embedded_iframe_${frame.id}` ||
        frameId !== frame.id || submittedLocationId !== locationId ||
        typeof fingerprint !== 'string' || !fingerprint.trim()) return;

    redirected = true;
    window.location.assign('thank-you.html');   // relative: stays inside this page's folder
  });
})();
