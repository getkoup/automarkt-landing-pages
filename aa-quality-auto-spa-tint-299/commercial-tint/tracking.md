# Tracking

None added yet. Waiting for the user to confirm tracking.

The other A&A pages on aaquality.getkoup.com use GTM `GTM-NFRKT6JQ` and Google Ads `AW-18361539514` (see `../tracking.md`). They are not copied here until the user approves.

| What | ID / URL | Where |
|---|---|---|
| GHL form | `FdhPqtOtfmYNSiFMqtnP` ("Commercial Tint: - (google) - 30%"), location `TXxNV98lwcFda3M2Qeuo` | index.html hero (`inline-FdhPqtOtfmYNSiFMqtnP`, eager) + lower card (`inline-FdhPqtOtfmYNSiFMqtnP-lower`, lazy), pre-wrapped against the form_embed reload; `ghl-thanks.js` → https://aaquality.getkoup.com/thank-you.html after the verified success message |

- Embedded 2026-12-08. Headless check: both frames load, auto-size to 438px (iframe-resizer `init`), and GHL reports location `TXxNV98lwcFda3M2Qeuo`. The form was duplicated from the $249 tint form: its submit text still reads "Claim my $249 ceramic tint ↗" and it asks for "Car Details"; to be fixed in GHL by the user.
