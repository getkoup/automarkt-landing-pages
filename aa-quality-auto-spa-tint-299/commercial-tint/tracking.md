# Tracking

None added yet. Waiting for the user to confirm tracking.

## Google Ads + Google Tag Manager (added 2026-12-08)
- User-supplied in chat on 2026-12-08 for the A&A pages: Google Ads `AW-18361539514` and GTM `GTM-NFRKT6JQ` (the same IDs as `../tracking.md`).
- The gtag loader + config and the standard GTM loader are in `<head>`, and the GTM noscript iframe sits right after `<body>`, the same snippets the main A&A page uses. The user's pasted GTM part loaded `gtm.js` as a plain script without the `gtm.start` event, so the standard GTM snippet is used instead (same container ID).
- No conversion label or custom event was added. Leads are counted on the shared thank-you page, which carries the same tags.

| What | ID / URL | Where |
|---|---|---|
| GHL form | `FdhPqtOtfmYNSiFMqtnP` ("Commercial Tint: - (google) - 30%"), location `TXxNV98lwcFda3M2Qeuo` | index.html hero (`inline-FdhPqtOtfmYNSiFMqtnP`, eager) + lower card (`inline-FdhPqtOtfmYNSiFMqtnP-lower`, lazy), pre-wrapped against the form_embed reload; `ghl-thanks.js` → https://aaquality.getkoup.com/thank-you.html after the verified success message |

- Embedded 2026-12-08. Headless check: both frames load, auto-size to 438px (iframe-resizer `init`), and GHL reports location `TXxNV98lwcFda3M2Qeuo`. The form was duplicated from the $249 tint form: its submit text still reads "Claim my $249 ceramic tint ↗" and it asks for "Car Details"; to be fixed in GHL by the user.
