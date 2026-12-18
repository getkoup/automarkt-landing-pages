# Tint Lab Memorial — booking version

- Landing page at `/memorial/cc/199/` and confirmation at `/memorial/cc/199/thank-you.html`. Both intentionally omit the Meta Pixel, its image fallback and Google tags.
- Both embedded forms use the existing GHL form `DdFu81EYTl2JKRBHxrjS` for location `dfwu3OcgOzSxGLjc8RgN`. A verified form success opens the relative `thank-you.html`.
- **Book Now** opens GHL calendar `6mOC5dPgOebbMKGhBx6u`. A successful booking on that calendar reveals the optional $99 front windshield add-on.
- If accepted, `booking.js` posts the calendar, appointment and contact IDs to `/memorial/cc/199/api/addon`. The Netlify function updates the appointment notes and confirms the save. The page offers a call if the update fails.
- Call links use `tel:+18329908365`.
