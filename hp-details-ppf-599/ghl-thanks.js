// Send the visitor to HP's shared thank-you page only after GHL reports a successful
// submission from this exact form. GHL's form posts
//   ['set-sticky-contacts', 'embedded_iframe_<frameId>', '<frameId>', locationId, fingerprint]
// to the parent page after a submission succeeds. Load, resize, query-param and
// returning-visitor messages are ignored. No ad events or analytics are added.
// Every HP page uses the brand's one thank-you page (hpdetails.getkoup.com/thank-you.html);
// the sessionStorage key only lets that page point "Back to the offer" here.
(() => {
  'use strict';
  const formId = 'RmlVi43fyt8mv5nvnPfT'; // GHL form "Highway Protection Package  - 599 " 
  const thankYou = 'https://hpdetails.getkoup.com/thank-you.html';
  let redirected = false;

  window.addEventListener('message', event => {
    if (redirected || event.origin !== 'https://api.leadconnectorhq.com' ||
        !Array.isArray(event.data)) return;
    const frame = document.querySelector('iframe.ghl-form-frame');
    if (!frame || frame.dataset.formId !== formId ||
        event.source !== frame.contentWindow) return;

    const [action, storageKey, frameId, locationId, fingerprint] = event.data;
    if (action !== 'set-sticky-contacts' ||
        storageKey !== `embedded_iframe_${frame.id}` || frameId !== frame.id ||
        typeof locationId !== 'string' || !locationId ||
        typeof fingerprint !== 'string' || !fingerprint.trim()) return;

    redirected = true;
    try { sessionStorage.setItem('hp-thank-you-offer', 'ppf-599'); } catch (e) { /* storage blocked: back link falls back to / */ }
    window.location.assign(thankYou);
  });
})();
