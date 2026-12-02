# Power Pro Studios — $599 Front Bumper PPF

Created 2026-12-02. Local build; not published yet.

## Client and offer
- Client: Power Pro Studios, 10475 Irma Dr, Unit 17, Northglenn, CO 80233 (address confirmed by the user for `power-pro-ceramic-coating-599`; also shown on powerprostudios.com).
- Phone: (720) 605-4910. Hours: Mon–Sun 8–6 (powerprostudios.com footer).
- Offer (user request): **Front Bumper PPF, $599**.
- No crossed-out price, expiry, film brand or warranty term is shown: none were supplied.
- Instagram: https://www.instagram.com/power_pro_studios/ · Google listing: https://share.google/DI2ra1Foxu9KYxyn5

## Structure
- Copies the section structure of `dapper-pros-ppf-499` (sticky top bar, hero with offer + form card, mobile install photo, 3-item proof strip, 3 coverage cards, dark "roads" section, offer spotlight, CTA bar, why-film banner + 4 points, reviews marquee, 4 steps, CTA bar, FAQ, final CTA, footer, sticky mobile "Claim My Offer · $599" button that hides while the form card is on screen).
- Code is copied into this folder; nothing references the Dapper folder.

## Content source
- PPF copy paraphrased from https://www.powerprostudios.com/paint-protection-film (fetched 2026-12-02): transparent urethane film; virtually invisible; protects against rock chips, road salt, insect acids and minor abrasions; certified technicians; surface prep; no bubbles, seams or edges; preserves factory finish and resale value.
- Per client request (2026-12-02): never mention self-healing film anywhere on the page; benefits used instead are rock chip protection, salt/bug-acid resistance and near-invisible finish.
- Colorado road copy (highways, mountain runs, winter de-icer) is general local context, not a client claim. Do not name specific highways (I-25, E-470 removed per client request).

## Brand / design
- Logo `media/logo.png` (chrome lettering, navy outline, blue "STUDIOS" badge) copied from `power-pro-ceramic-coating-599/assets`.
- Colors: brand blue `#0057e1` (official site CSS), lighter `#2f7bff` on dark, navy `#0b1f4d`, graphite `#0a0b0d`, titanium grays `#f2f3f5 / #c9ccd2 / #8e939c`.
- Look requested: "Apple Pro" texture → graphite + brushed titanium (film grain + fine brushed lines), titanium gradient headline/price, glass cards, rotating titanium/blue border on the form card. System SF font stack with Inter fallback. Motion disabled under reduced-motion.

## Photos
- From powerprostudios.com PPF page (Wix media `8e7824_*`): `ppf-hero` (Audi in Power Pro studio), `rock-chips`, `ppf-install`, `installer`, `hood-film`.
- `truck-ford`, `truck-ram`: Power Pro homepage vehicle photos (copied from the ceramic page's assets).

## Reviews
- Rating shown: 4.8 from 179 Google reviews. Count from the user, who checked Google on 2026-12-02; 4.8 stars confirmed in Google Maps the same day. (Was 166 on 2026-10-26.)
- Seven verified Google review excerpts with profile images. Michelle Valle's mentions full-body PPF; the rest are coating/correction/tint reviews. No PPF-specific reviews were invented.

## CTA / form
- Native GHL form "Front Bumper - 599" (`cOK1P8DdUM19vzLVdGrY`) in the hero card. After a successful submit the visitor goes to `thank-you.html` (graphite/titanium style, logo, call button, address, hours; says it's a quote request, not a booked appointment). Details in `tracking.md`.
- All buttons scroll to `#quote`; call links use (720) 605-4910.
