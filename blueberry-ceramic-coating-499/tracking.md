# Tracking: blueberry-ceramic-coating-499

| Type | ID / URL | Where | Added |
|---|---|---|---|
| GHL form | `lU6kB7GuNpdYYqi9Cr7f` (“Ceramic Coating (Google) - 499”) · https://api.leadconnectorhq.com/widget/form/lU6kB7GuNpdYYqi9Cr7f | `index.html`: hero card `#inline-lU6kB7GuNpdYYqi9Cr7f-hero` + quote card `#inline-lU6kB7GuNpdYYqi9Cr7f-quote` (lazy-loaded); loader `https://link.msgsndr.com/js/form_embed.js` | 2026-12-10 |
| Google Tag Manager | `GTM-PTH3Q847` | `index.html` + `thank-you.html` (`<head>` script + `<noscript>` iframe after `<body>`) | 2026-12-10 |
| Google Tag Manager | `GTM-TFM7D36G` | `index.html` + `thank-you.html` (`<head>` script + `<noscript>` iframe after `<body>`) | 2026-12-10 |

- After a successful GHL submit, `form-submit.js` waits 1.2s then redirects to `thank-you.html`. Not submission-tested (no test lead sent).
- Form styling: [ghl-form.css](ghl-form.css), pasted into the form's Styles → Advanced → Custom CSS (live form already shows it).
- Both GTM containers were supplied by the user for Blueberry. Installed with the standard GTM loader (pushes `gtm.start` so All Pages triggers fire), keeping the supplied `gtag` shim. Conversion tags should fire on `thank-you.html`.
