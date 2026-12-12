# Mango $399 10-Year Ceramic Coating (Meta): tracking and lead capture

- **Meta Pixel `861708163241145`** (supplied by the user 2026-12-12, for this cc-399 page only). Base code at the end of `<head>` in `index.html` (PageView) and `thank-you.html` (PageView + `Lead`). `thank-you.html` is reached only after a successful form submission, so `Lead` fires once per lead. Not copied to any other Mango page.
- No Google tag, GTM or GA. The user asked for no Google tracking code on this page (2026-12-10): it is for Meta traffic. The Mango Google tags (`AW-17824235340`, `GTM-NWR5JN89`) from the Google version were not copied.

## GHL form (supplied by the user 2026-12-10)
- Form "Ceramic Coating (Meta) - 399", ID `u0mA08y94UG8ZhCrMDHh`, Mango GHL location `todSFcSuIugBi4Ef9kmv` (found in the published form; same location as the other Mango pages).
- Published fields (seen live 2026-12-10): Full Name *, Phone *, Car Details * (placeholder "Enter your vehicle year/model/make"). The form already renders dark (#1c1c1a) with an orange button, so no Custom CSS handoff is needed.
- **User action:** the button still reads "REQUEST FREE QUOTE". Suggested text in GHL: "Claim My $399 Coating".
- The phone field's country flag follows the visitor's location (GHL setting); set a US default in the form if wanted.
- Embedded inline twice: hero card (`inline-u0mA08y94UG8ZhCrMDHh`, eager) and lower `#quote` card (`inline-u0mA08y94UG8ZhCrMDHh-lower`, lazy). Each iframe is pre-wrapped (`<id>-div > <id>-wrapper.ep-wrapper`) so `form_embed.js` does not move and reload it.
- `data-cookie-consent` / `data-cookie-consent-provider` from the user's snippet were left out, matching the other Mango embeds.
- Script order: `ghl-thanks.js`, `site.js`, then `form_embed.js`, all `defer` (same as the Google version; `site.js` handles ready state and frame height).
- **Own thank-you page, `thank-you.html`.** `ghl-thanks.js` goes to it only on GHL's `set-sticky-contacts` success message from one of this form's two frames (origin `https://api.leadconnectorhq.com`, matching frame, form and location). User rule 2026-12-10: the thank-you page must not mention the offer or price; it says "Thank you. We got your request. Someone from the Mango team will reach out to you shortly", with a call button, directions and the address. The shared mango.getkoup.com/thank-you is not used: it names the offer and loads Google tags.
- `thank-you.html` fires the Meta Pixel `Lead` event (added 2026-12-12).
- Chrome check 2026-12-10 at 1440 and 390 px: hero form loads and becomes clickable, frame grows to the form's full height (369 px desktop, 413 px phone, no inner scroll), no page overflow. Posting GHL's success message from inside the real form frame goes to `thank-you.html`; the same message posted from the page itself is ignored. Not tested with a real lead.

- Form cards have no call button (removed at the user's request 2026-12-10); the address row follows the form.

## Links
- Calls: `tel:+13463472866`. Directions: https://www.google.com/maps/dir/?api=1&destination=6166+Westheimer+Rd+Houston+TX+77057
- Google listing: https://share.google/qQOD1Eu1YHwjxboAc. Review cards link to each reviewer's Google contributor page; no Google widget or script is loaded.
