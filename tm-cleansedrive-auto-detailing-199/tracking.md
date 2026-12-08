# Tracking

No pixels or ad tags have been supplied for this page yet. The GHL lead form is embedded (below).

Notes:
- The client's own website (tmcleansedrive.com) carries a Meta pixel and a GHL booking widget. They were **not** copied here; add tracking only when the user supplies it for this page.

| What | ID / URL | Where |
|---|---|---|
| GHL form | `6SIsdahwboqgE0FiAU9j` ("Detailing (Google) - $20 off"); no location ID in the supplied embed | index.html hero (`inline-6SIsdahwboqgE0FiAU9j`, eager) + lower card (`inline-6SIsdahwboqgE0FiAU9j-lower`, lazy), pre-wrapped against the form_embed reload; one `form_embed.js` script |

- Form embedded 2026-12-08 from the user's pasted embed code. Headless check at 1440px and 390px: both frames load with the custom CSS applied (fields Full Name → Phone → Car Details, button "Claim $20 off ↗"). No test lead was submitted.
- Thank-you page added 2026-12-08: `thank-you.html` (noindex, no tracking tags yet). `ghl-thanks.js` redirects to it after GHL's verified success message from either form frame. The supplied embed has no location ID, so the script does not compare one. Verified on the live domain 2026-12-08 with a mocked GHL success message (redirects to `thank-you.html`); not yet tested with a real submission.
