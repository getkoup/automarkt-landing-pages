# Mango $1,299 Full Front End PPF: tracking and lead capture

- **No tracking installed.** No Google Ads, GTM, GA, Meta pixel or conversion events. The other Mango pages use `AW-17824235340` (+ `GTM-NWR5JN89` on the shared thank-you page); it was not copied here because the user hasn't supplied tracking for this page. The source ad is a Meta ad, so a Meta pixel may be wanted.

## Own form with a year rule (2026-12-29; overrides the GHL embed notes below)
User rule: 2023 and newer go to GHL; anything older is kept with us and never sent to GHL.

- Both GHL iframes are replaced by our own form (`lead-form.js`): full name, phone, year, make and model. It posts to `/1299-ppf/api/lead`, the Netlify function `netlify/functions/lead.mjs`. The cutoff is `MIN_YEAR` there; the message in `index.html` (twice) also says 2023.
- **2023+**: contact created or updated in GHL location `todSFcSuIugBi4Ef9kmv` with source `PPF (Meta) - 1299` and Car Details (`0r1JpR1sTyShhunYqUOy`) as "2024 Nissan Murano". Tags `ppf`, `$1299`, `website` (seen on a normal form lead) and `1299 website ppf` are added without removing existing tags. A note holds the car and the ad's UTM values, fbclid and gclid. Then the visitor goes to the shared thank-you page.
- **Older**: saved only in Netlify Forms, list `ppf-1299-saved-leads`. The visitor stays on the page and sees that the price is for 2023 and newer, with a call button. They never reach the thank-you page, so its Google tags do not count them.
- **GHL fails**: the lead is saved in the same list with the reason "ADD TO GHL BY HAND". Entries that fill the hidden spam field are saved there too.
- Differences from the GHL form: no GHL form submission is recorded, so workflows that start on "Form submitted" do not run, GHL's own attribution panel stays empty (use the note), and there is no GHL CAPTCHA.
- A repeat lead who already has the `1299 website ppf` tag does not start a "tag added" workflow again.

## Layout change 2026-12-22 (overrides older embed notes below)
- The same form is now embedded twice: hero `#claim` card (eager) and lower `#lower-quote` card (lazy, ID suffix `-lower`). `site.js` replaces `form-ui.js` for ready state and frame height; `ghl-thanks.js` accepts success from either frame. Checked locally with a simulated success message, not a real lead.

## GHL form (supplied by the user 2026-11-25)
- Form "PPF (Meta) - 1299", ID `JVf4YIQ8z0ZBsPf6LWIi`, Mango GHL location `todSFcSuIugBi4Ef9kmv` (read from the published form; same location as the other Mango pages).
- Published fields: Full Name *, Phone *, Car Details * (placeholder "Enter your vehicle year/model/make"). The button reads **Get My $1,299 Offer** (seen live 2026-11-25). The Custom CSS from `ghl-form.css` is already live on the form.
- Embedded once, inline in the hero `#quote` card as iframe `inline-JVf4YIQ8z0ZBsPf6LWIi` (Dapper pattern). The supplied STICKY_SIDEBAR layout was dropped so the frame stays in the card and loads once. `data-cookie-consent` attributes were left out, matching the other Mango embeds.
- Fast load: preconnects to the GHL hosts, high-priority preload of `form_embed.js`, eager iframe. `form-ui.js` shows a shimmer skeleton until GHL reveals the form, shows it anyway 2.5 s after load, and shows a call fallback after 8 s. It also keeps `scrolling="no"` so no inner scrollbar appears.
- Frame height 376 px (392 px at ≤560 px). Chrome check 2026-11-25 at 1440, 390 and 320 px: one form document request, form revealed, inner scrollHeight = frame height (no inner scroll), no page overflow. Console errors seen were from GHL's Cloudflare CAPTCHA inside the frame.
- Phone country flag follows the visitor's location (GHL setting); set a US default in the form's phone field if wanted.
- **Redirects to the shared thank-you page (user request 2026-12-23), replacing the on-page modal from 2026-11-25.** `ghl-thanks.js` goes to https://mango.getkoup.com/thank-you only on GHL's `set-sticky-contacts` success message from one of this page's form frames (origin `https://api.leadconnectorhq.com`, matching frame, form and location).
- The shared page shows the same message for every offer, with no price and no back link.
- The shared page carries `AW-17824235340` and `GTM-NWR5JN89`, so those tags load for PPF leads too. No Meta pixel is installed on either page for this offer.

## GHL Custom CSS handoff (user action)
- `ghl-form.css` in this folder is the complete replacement Custom CSS for this page's form: transparent wrappers, translucent dark glass fields, cream uppercase labels, orange focus ring, orange gradient pill button with dark text (matches the page's `.btn`), no `@import`. It is not part of the public build.
- In GHL: open the form → Styles → Advanced → Custom CSS → select all, replace with the whole file → Save → Publish.
- Suggested form setup: single column, Full Name → Phone → Car Details (year/make/model); native button text **Get My $1,299 Offer**; form top margin and outer padding 0 (the page card supplies the heading).
- Native phone flag/country code, validation, consent and CAPTCHA keep working.
- Checked 2026-11-25 by injecting it into a saved copy of a published GHL form (scripts stripped) inside a mock of the page card: fields, labels and button rendered as intended. Not applied in GHL by the agent.
