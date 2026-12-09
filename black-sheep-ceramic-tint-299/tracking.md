# Black Sheep Ceramic Tint — Tracking & Forms

- Google Tag Manager: `GTM-TVXZVFZT`, explicitly supplied by the user on October 30, 2026.
- Standard GTM JavaScript snippet installed once near the top of `index.html`’s `<head>`.
- Matching noscript iframe installed once immediately after the opening `<body>`, following Google’s documented placement. The user labeled this block “Footer”; it is placed in the supported body position without changing its ID or contents.
- Corrected the malformed supplied closing comment (`<!-- End Google Tag Manager →`) to a valid HTML `-->` comment so it cannot hide subsequent page markup.
- No separate Google Ads, GA, Meta pixel, webhook or conversion ID added. Tags configured inside this GTM container are managed by the user.
- Source: user-supplied snippets. Installation guidance: https://support.google.com/tagmanager/answer/14847097 .
- No synthetic conversion event or test lead sent.
- No DetailNow tracking, forms, reviews or contact details copied into this page.
- Both enquiry panels embed the user-supplied native GHL form. Dummy fields and preview-only submit handlers have been removed. Native GHL validation, consent and submission remain unchanged.
- GHL form: `bIVvIxFknypyGKzqLq2V`, “Ceramic Tint (Google) - 299”, supplied by the user on November 13, 2026. Replaces the earlier form `5peUzH16pwlf56CJZQhz` (“Ceramic Tint (Google Ads) - $299”, location `gtMRJUK503ZFZoQA2iUy`).
- URL: https://api.leadconnectorhq.com/widget/form/bIVvIxFknypyGKzqLq2V
- The supplied sticky-sidebar configuration is adapted to INLINE layout inside both existing quote cards, with unique iframe IDs. Native `form_embed.js` is included once and handles frame resizing.
- Cookie-consent attributes retained. Native validation and submission are retained; the landing page now redirects on the verified successful-submit message. No real test lead submitted.
- Custom CSS source: `ghl-form.css`; changes inside GHL must be published there to affect the iframe.
- Direct call links: `tel:+14084045965` (408) 404-5965, supplied by the user on 2026-11-26. Replaces 510-391-6010 on the tint page only. `thank-you.html` showed (408) 915-1488 until 2026-12-10; it now shows (408) 538-0502 (`tel:+14085380502`), the same number as the Sunnyvale pages.
- Google business link supplied by user: https://share.google/WNLOI7KssYVDi9VTj
- Instagram supplied by user: https://www.instagram.com/blacksheep_autodetailing/
- Official website and testimonial source: https://blacksheepautodetailing.com/
- Directions: Google Maps query for 2878 Prune Ave R, Fremont, CA 94539, explicitly supplied by the user.

## Installation verification

- Chrome local check: exactly one `gtm.js?id=GTM-TVXZVFZT` request, HTTP 200, and the container appears in `window.google_tag_manager`. One `gtm.js` startup event in dataLayer.
- Matching noscript block is the first body element. Both native GHL forms still load; no horizontal overflow or page errors observed.
- This verifies container loading and placement, not individual conversions, tags or account-side trigger configuration. No conversion event or test lead sent.

## Successful-submit redirect and thank-you page

- Confirmation URL for this tint page (since 2026-11-26): https://blacksheep.getkoup.com/thank-you-fremont.html (Fremont address, (408) 404-5965). It replaces `/thank-you.html` for this page. `/thank-you.html` is still served here, with the Sunnyvale details, for the three 30% pages.
- If a GTM/Ads conversion trigger matches the thank-you URL, "contains thank-you" covers both pages, but "equals /thank-you.html" does not cover the Fremont page.
- Listener: `ghl-thanks.js`, loaded before the native embed loader.
- Form ID `bIVvIxFknypyGKzqLq2V`; location ID `FmAd0QLqa1tTJD2hp0EM`, read from the published widget on November 13, 2026 (the new form is in a different GHL location than the old one).
- Verified the deployed native GHL bundle `https://stcdn.leadconnectorhq.com/_preview/cuexcqRf.js` emits `['set-sticky-contacts', 'embedded_iframe_<frame-id>', '<frame-id>', '<location-id>', '<fingerprint>']` after successful submission.
- Listener accepts only the exact GHL origin, one of this page's two iframe windows, the expected form/frame/storage/location IDs and a nonempty fingerprint. Separate `_ud` contact-data messages, loads, resizes, errors, other origins and malformed messages are ignored. Redirect is handled once.
- Same supplied GTM `GTM-TVXZVFZT` on both thank-you pages. No new conversion tag/event, account setting or real test lead added. Direct visits do not emit a custom form-success event.
- Redirect QA used isolated browser frame fixtures with the native message shape; no real form submission. Negative messages were rejected, both embedded forms redirected, and the thank-you page rendered at mobile/desktop widths. GTM/CRM network requests were blocked during simulated redirects to avoid synthetic conversions.
