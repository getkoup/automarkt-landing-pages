# Tracking: tint-lab-nano-ceramic-tint-199

| Location | Meta Pixel |
|---|---|
| Galleria | `1508065901526461`, supplied by the user 2026-12-17 for Galleria only. `galleria/index.html`: PageView. `galleria/thank-you.html`: PageView + `Lead` (reached only after a successful submission) |
| Jersey Village | `1494942135942006`, supplied by the user 2026-12-17 for Jersey Village only. `jersey-village/index.html`: PageView. `jersey-village/thank-you.html`: PageView + `Lead` (reached only after a successful submission) |
| Memorial | `1700436705030316`, supplied by the user 2026-12-17 for Memorial only. `memorial/index.html`: PageView. `memorial/thank-you.html`: PageView + `Lead` (reached only after a successful submission) |

Do not copy one location's pixel to another. No Google tags: the ones on the older `tint-lab/` pages were not copied.

| Location | Form | GHL location |
|---|---|---|
| Jersey Village | `uhJNFvn0YIxO8CND59Pb` ("Nano Ceramic Tint - 199 [ Meta ]") | `pxdhJJfDvMjUfbPgeNBe` |
| Memorial | `DdFu81EYTl2JKRBHxrjS` ("Nano Ceramic Tint - 199 [ Meta ]") | `dfwu3OcgOzSxGLjc8RgN` |
| Galleria | `jCfXTEecGwVKbYJf1Lw6` ("Nano Ceramic Tint - 199 [ Meta ]") | `G6uEzko1vb3yqOezNoXg` |

Supplied by the user 2026-12-16; each is in the hero and lower cards. `ghl-thanks.js` opens that location's own `thank-you.html` after a confirmed submission.

Call link on all three pages: `tel:+18329908365`.

`ghl-form.css` is the complete Custom CSS for all three location forms (Styles -> Advanced -> Custom CSS). Transparent background, so the page's glass card shows through. Fields: Full Name, Phone, Car Details, one column. Button: "Book Now". Outer padding and top margin 0.

## Booking calendars and windshield add-on for `/<location>/cc/199/` only

The original `/<location>/cc/` pages retain the pixels above and the call and directions confirmation. Each new booking page uses the same location's form and its own confirmation. Neither page in the booking flow includes a Meta Pixel or Google tag.

| Location | GHL calendar | Token (Netlify env var) |
|---|---|---|
| Jersey Village | `dpuy1RJG2Pwqt3D4KRxo` ("TINT $199") | `TINTLAB_GHL_TOKEN_JERSEY_VILLAGE` |
| Memorial | `6mOC5dPgOebbMKGhBx6u` ("TINT $199 Summer Special.") | `TINTLAB_GHL_TOKEN_MEMORIAL` |
| Galleria | `DkqzXOth9Sl5heBXHR0I` ("Tint 199 Galleria") | `TINTLAB_GHL_TOKEN_GALLERIA` |

- "Book Now" opens that location's calendar in place. `booking.js` shows the $99 front windshield offer only after GHL posts `msgsndr-booking-complete` for that calendar, and keeps the appointment ID GHL sends in `set-sticky-contacts`.
- "Yes, add it" posts to `/<location>/cc/199/api/addon` (the Netlify function `netlify/functions/addon.mjs`). It adds "ADD-ON: Front windshield $99 (usually $200), due at visit…" to that appointment's description, keeping anything already there. It accepts only the three calendars above and only appointments booked in the last 30 minutes. If it cannot confirm the save, the page asks the customer to call.
- Tokens: a GHL private integration "Koup booking add-on" in each location's sub-account, created 2026-12-18 with only View Calendars, View/Edit Calendar Events and View Contacts. Values are stored only in the Netlify project's environment variables, never in Git or the page.
