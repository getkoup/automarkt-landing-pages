(() => {
  const frame = document.getElementById('inline-A5E6vYOX5qcMejkX3u0M');
  if (!frame) return;

  function onSubmission(event) {
    if (event.origin !== 'https://api.leadconnectorhq.com' ||
        event.source !== frame.contentWindow || !Array.isArray(event.data)) return;

    // GHL also sends contact-storage and resize messages; neither confirms a quote.
    const [action, key, frameId, locationId, fingerprint] = event.data;
    if (action !== 'set-sticky-contacts' || key !== `embedded_iframe_${frame.id}` ||
        frameId !== frame.id || locationId !== 'u0zdecOvugwYiWUUOmTI' ||
        typeof fingerprint !== 'string' || !fingerprint.trim()) return;

    window.removeEventListener('message', onSubmission);
    window.location.assign('thank-you.html');
  }

  window.addEventListener('message', onSubmission);
})();
