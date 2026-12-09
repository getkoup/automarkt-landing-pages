# Tracking

## Ads / analytics (supplied by the user 2026-12-09)

| Tag | ID | Placement | Pages |
|---|---|---|---|
| Google tag (Google Ads) | `AW-16828382025` | first thing in `<head>` | `index.html`, `thank-you.html` |
| Google Tag Manager | `GTM-KZ3TNSRX` | standard loader in `<head>` right after the Google tag; noscript iframe right after `<body>` | `index.html`, `thank-you.html` |

- `AW-16828382025` is pasted as given: `gtm.js?id=AW-16828382025` loader + `gtag('js', new Date())`, no `gtag('config')` line.
- `GTM-KZ3TNSRX` was pasted as a gtag-style snippet (`gtm.js?id=GTM-KZ3TNSRX` + `gtag('js')`), which skips the `gtm.start` event. The standard GTM loader + noscript for the same container is used instead, as on the other agency pages.
- Both tags are on the thank-you page too, so a conversion can fire on the `thank-you.html` page view. No conversion event, GA or Meta pixel is hard-coded; conversions are expected to be configured in GTM / Google Ads.

## Lead form

Notes:
- The client's own website (tmcleansedrive.com) carries a Meta pixel and a GHL booking widget. They were **not** copied here; add tracking only when the user supplies it for this page.

| What | ID / URL | Where |
|---|---|---|
| GHL form | `kHmRyuBxw18EnrKEJ2Np` ("Detailing (Google) - $20 off"); no location ID in the supplied embed | index.html hero (`inline-kHmRyuBxw18EnrKEJ2Np`, eager) + lower card (`inline-kHmRyuBxw18EnrKEJ2Np-lower`, lazy), pre-wrapped against the form_embed reload; one `form_embed.js` script |

- Form embedded 2026-12-08 from the user's pasted embed code. Headless check at 1440px and 390px: both frames load with the custom CSS applied (fields Full Name → Phone → Car Details, button "Claim $20 off ↗"). No test lead was submitted.
- Thank-you page added 2026-12-08: `thank-you.html` (noindex, no tracking tags yet). `ghl-thanks.js` redirects to it after GHL's verified success message from either form frame. The supplied embed has no location ID, so the script does not compare one. Verified on the live domain 2026-12-08 with a mocked GHL success message (redirects to `thank-you.html`); not yet tested with a real submission.
- 2026-12-09: form replaced at the user's request. Old form `6SIsdahwboqgE0FiAU9j` → new form `kHmRyuBxw18EnrKEJ2Np` (same name and fields: Full Name, Phone, Car Details). The custom CSS is already applied on the new form; its button reads "Request Free Quote". `data-cookie-consent` attributes from the pasted embed were left out, as on the other agency pages.
- 2026-12-09 (later): form replaced again with `JkVdORXNs915FSnZugtA`, a copy with a fourth field: **Package**, a single dropdown (not required), query key `package`, GHL field `contact.single_dropdown_21an`. Options: Standard Full Detail, Premium Full Detail, Elite Full Detail, Standard Interior, Premium Interior, Wash & Wax, Clay & Seal, Paint Enhancement.
- Package pre-selection: every package button on the page carries `data-package`. On click, `site.js` writes `?package=<name>` into the page URL (`history.replaceState`) and reloads the form frames. GHL's form reads the parent page's query string on load and selects the matching option. The option text in GHL must match `data-package` exactly. Values on the iframe `src` are ignored by GHL; only the parent URL works. Verified in headless Chrome at 1440px and 390px (Premium Full Detail, Wash & Wax, Paint Enhancement); no lead submitted.
- An ad URL can pre-select a package too, e.g. `?package=Premium+Full+Detail`.
- `ghl-form.css` gained section 4b (dropdown styling; the option list opens upward so the fixed-height frame does not clip it). The user pastes it into GHL.
- 2026-12-09 (latest): at the user's request the page is back on form `kHmRyuBxw18EnrKEJ2Np` ("Detailing (Google) - $20 off"), which the user updated with the same Package dropdown (query key `package`, GHL field `contact.package`, same eight options) and the dropdown CSS. The copy `JkVdORXNs915FSnZugtA` is no longer embedded.
