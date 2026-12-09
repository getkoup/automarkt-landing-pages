# A&A Quality Auto Spa: Auto Detailing · Up to 30% Off

Built 2026-12-07 on branch `aa-quality-commercial-tint-detailing`.

## Brief
- **Client:** A&A Quality Auto Spa, 1810 First Oaks Street, Suite 190, Richmond, TX 77406 · (832) 993-8411 · aaqualityautospa@gmail.com · Mon–Sun 7:00am–7:00pm.
- **Request (WhatsApp):** "Up to 30% off on Auto Detailing" for AA Quality, using the structure of https://blacksheep.getkoup.com/auto-detailing-30/.
- **Offer:** up to 30% off, limited time. No base prices given and none invented.
- **Planned URL:** https://aaquality.getkoup.com/auto-detailing/ (price-free path, subfolder of the main A&A site, like `hp-details-ceramic-coating-499/ppf/`).
- **Thank-you:** the shared, offer-free https://aaquality.getkoup.com/thank-you.html (`ghl-thanks.js`, active once a GHL form is embedded).
- **Google profile (user link):** https://share.google/0cWQaOWufAoWxWITI (could not be opened from here; Google blocks automated fetches). The page links to the known A&A listing https://share.google/fkKTXEMhBbJTzeqmd.

## Structure
Copied from `black-sheep-auto-detailing` section by section: offer ribbon, header, photo hero with offer badge + form card, trust strip, services (4 cards), process, explainer split, gallery (5), why choose (6), reviews carousel, lower quote card, FAQ, location, footer. Recoloured in A&A navy and gold with Manrope (the font used on the other A&A pages).

## Content sources (all A&A's own)
- https://aaqualityautospa.com/auto-detailing: H1 wording, hero lede and bullets, "What auto detailing is" (services cards), "Why detailing matters" (explainer checklist, same-week appointments), the 4-step process, gallery intro, all detailing FAQs, Rosenberg / Fort Bend County service area, hours.
- https://aaqualityautospa.com/about: family-owned, quality workmanship / attention to detail / customer service, indoor hexagon-lit bays, "Real advice, no pressure".
- https://aaqualityautospa.com/ (home): trained technicians, premium materials only, 5.0 / 5 Google rating (review count not shown, as on the $199 page).
- Reviews: four 5-star Google reviews already recorded in `../assets/sources.json` (Paul Ruffino, Jose Garcia (lightly trimmed), Ryan Clark, Manohar Perumal).

## Images (A&A website, hitekmarketing dealer files, downloaded 2026-12-07)
- Hero background: `hero-bay-wide.webp` (1774x887) and `hero-bay-tall.webp` (900x1125, phones). Source: A&A site photo 1236f3b8 (red Lamborghini Urus in the hexagon-lit bay, only 1024x768), widened on 2026-12-08 with ChatGPT Image (via Codex) at the user's request: the shop was extended to the left (desktop) and upward (phone). The car is the real customer car, but the AI pass subtly re-rendered its reflections and wheel detail, so treat it as an enhanced photo; replace it with a real wide shot if A&A supplies one.
- `hero-detailing.webp` (a188bd0c, front view of the red Urus) is now only used in the gallery.
- `detail-hand-wash.webp`: 858f9dc4, classic car hand wash. `detail-classic-gloss.webp`: 2cd2f90d. `detail-interior.webp`: b1b9ba3d, Lamborghini interior. `shop-bays.webp`: a403e2f7, inside the shop.
- `detail-mobile-interior.webp`: 10d4845d (750x913), mobile interior detail in a customer's driveway, added to the gallery 2026-12-09 in place of the duplicate hand-wash tile (the hand-wash photo stays in the "Why detailing matters" block).
- Not used: mobile photos 664b4b16 and 26471267. Their sign shows the sister company's phone number (281-660-8618), which must not appear on this page.

## Mobile detailing (added 2026-12-09, user request)
- Source: the "Prefer Mobile Detailing?" block on https://aaqualityautospa.com/auto-detailing ("Prefer detailing at your home or office? ... brings full mobile detailing service to you.") and the sister site aaqualityautodetailing.com ("water & power included").
- Added inside existing sections only, no new section and no layout change: hero bullet, services intro, "Why detailing matters" paragraph, gallery intro + one tile, reason 05, one FAQ, the "Visit the shop" service-area line.
- 2026-12-09 (later, user request): the small note under the gallery was replaced by a full "Mobile Auto Detailing Service" split section (`#mobile`) between "Why detailing matters" and the gallery, same layout as the "Why detailing matters" block. Headline and "Serving Richmond, Rosenberg and Fort Bend County." line supplied by the user. Side image `detail-mobile-foam.webp` supplied by the user (foam-covered sedan in a driveway), cropped to 717x896 so the sister company's sign and phone number on the left are out of frame.
- All phone numbers, the offer and the form are unchanged. Mobile leads use the same form and (832) 993-8411; the sister company's number and link are not on the page.

## Pending
- GHL form `z3i3v4EuDYpon0FvkCMl` embedded in both cards (see tracking.md). In GHL: change the submit text to "Claim up to 30% off ↗", set the default phone country to US, and replace "ourcompany" in the consent text with A&A Quality Auto Spa. Form CSS reference: `ghl-form.css` / `ghl-form.md`.
- Tracking: Google Ads `AW-18361539514` + GTM `GTM-NFRKT6JQ` added 2026-12-08 (see tracking.md).
