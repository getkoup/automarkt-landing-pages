# A&A Quality Auto Spa: Commercial Window Tint · Up to 30% Off

Built 2026-12-07 on branch `aa-quality-commercial-tint-detailing`.

## Brief
- **Client:** A&A Quality Auto Spa, 1810 First Oaks Street, Suite 190, Richmond, TX 77406 · (832) 993-8411 · Mon–Sun 7:00am–7:00pm.
- **Request (WhatsApp):** "Up to 30% off on commercial tint" for AA Quality. The user confirmed "commercial tint" means building tint like `1taketints-commercial-tint`, and asked for A&A content in the agreed structure.
- **Offer:** up to 30% off, limited time. No price; the CTA is a consultation (glass must be measured and checked first).
- **Planned URL:** https://aaquality.getkoup.com/commercial-tint/ (subfolder of the main A&A site). Thank-you: shared https://aaquality.getkoup.com/thank-you.html.

## Structure
Black Sheep service-page design (same CSS as `../auto-detailing/`) laid out in the order of the 1TakeTints commercial page: hero + form, trust strip, benefits (4), "why us" statement, consultation process (6 steps), applications gallery (4), quote card, FAQ, location, footer. No reviews section: A&A's Google reviews are all automotive (same rule as 1TakeTints).

## Content sources
- **A&A has no commercial tint content anywhere** on aaqualityautospa.com (whole sitemap checked 2026-12-07). Business facts and "why us" copy come from A&A's own home/about pages: family-owned, Richmond, trained technicians, premium materials only, precision application right the first time, real advice/no pressure, transparent pricing, service area.
- The building-tint benefits, process steps and FAQ are written fresh in general terms (heat, glare, UV fading, privacy, safety film; measure and check glass first). No 1TakeTints wording was reused.

## Assumptions to confirm with the client
- A&A installs commercial/building film at the customer's property.
- Film types implied: heat-control, frosted/reflective privacy and safety film. No brand named (HITEK is only confirmed for automotive film), no specs, warranty or savings claimed.
- "Offices, storefronts and other commercial spaces" as the property types.

## Images
- Hero background: `hero-lobby-wide.webp` (1774x887) and `hero-lobby-tall.webp` (900x1125, phones), generated on 2026-12-08 with ChatGPT Image (via Codex) at the user's request: a dusk office lobby with tinted floor-to-ceiling glass. It is an illustrative scene, not an A&A job, and carries no caption claiming otherwise. Replace it with a photo of a real A&A commercial install when one is available. `glass-blur.webp` is a blurred crop of it, used under the lower glass form.
- Building photos are copied from `1taketints-commercial-tint/assets` (generic showcase/stock images: office-frosted → `hero-office.webp` (now only in the gallery as "Office privacy"), lounge-windows, storefront-glass, glass-building, broken-glass → `security-film.webp`). Captions say "typical applications" and do not claim them as A&A jobs. **Replace with A&A's own commercial photos when available.**
- `shop-bays.webp`: A&A shop interior (a403e2f7) from aaqualityautospa.com.

## Pending
- GHL form `FdhPqtOtfmYNSiFMqtnP` embedded in both cards (see tracking.md). In GHL: change the submit text to "Claim up to 30% off ↗", replace "Car Details" with a business name / property field, set the default phone country to US, and replace "ourcompany" in the consent text with A&A Quality Auto Spa. Form CSS reference: `ghl-form.css` / `ghl-form.md`.
- Tracking: Google Ads `AW-18361539514` + GTM `GTM-NFRKT6JQ` added 2026-12-08 (see tracking.md).
