// Go to this page's own thank-you.html only after GHL reports a successful submission from
// this exact form. This page is for Meta traffic, so it does not use the shared Mango
// thank-you page (which mentions the offer and carries Google tags). GHL's form posts
//   ['set-sticky-contacts', 'embedded_iframe_<frameId>', '<frameId>', locationId, fingerprint]
// to the parent page after a submission succeeds. Load, resize, query-param and
// returning-visitor messages are ignored. No ad events or analytics are added.
(() => {
  'use strict';
  const formId = 'u0mA08y94UG8ZhCrMDHh';      // GHL form "Ceramic Coating (Meta) - 399"
  const locationId = 'todSFcSuIugBi4Ef9kmv';  // Mango Hand Car Wash GHL location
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
