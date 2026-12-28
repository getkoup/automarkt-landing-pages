// The page's own lead form (hero card + lower card). netlify/functions/lead.mjs decides what happens
// by vehicle year: 2023 and newer go to GHL and on to the thank-you page; older vehicles are saved
// with us only, and the visitor sees a message in the card.
(() => {
  'use strict';
  const THANK_YOU = 'https://mango.getkoup.com/thank-you';
  const HINTS = {
    name: 'Please enter your name.', phone: 'Please enter a valid phone number.',
    year: 'Please choose your vehicle year.', car: 'Please enter the make and model.',
  };
  const newest = new Date().getFullYear() + 1;

  document.querySelectorAll('form.lead-form').forEach(form => {
    const { year } = form.elements;
    for (let y = newest; y >= 1950; y--) year.add(new Option(y, y));

    const status = form.querySelector('.lead-status');
    const button = form.querySelector('.lead-submit');
    const showError = field => {
      const input = form.elements[field];
      status.textContent = HINTS[field];
      input.setAttribute('aria-invalid', 'true');
      input.focus();
    };
    form.addEventListener('input', event => { event.target.removeAttribute('aria-invalid'); status.textContent = ''; });

    let sending = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (sending) return;
      const data = Object.fromEntries(new FormData(form));
      const missing = Object.keys(HINTS).find(field => !data[field].trim());
      if (missing) return showError(missing);

      sending = true;
      button.disabled = true;
      button.textContent = 'Sending…';
      status.textContent = '';
      let result = null;
      try {
        const response = await fetch('api/lead', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, query: location.search }),
        });
        result = await response.json();
      } catch { /* handled below */ }

      if (result?.ok && result.eligible) return location.assign(THANK_YOU);
      if (result?.ok) {
        const done = form.nextElementSibling;
        form.hidden = true;
        done.hidden = false;
        done.focus();
        return;
      }
      sending = false;
      button.disabled = false;
      button.textContent = button.dataset.label;
      if (HINTS[result?.field]) return showError(result.field);
      status.innerHTML = 'That did not go through. Please try again or call <a href="tel:+13463472866">(346) 347-2866</a>.';
    });
  });
  // Coming back with the browser's Back button: make the form usable again.
  addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
})();
