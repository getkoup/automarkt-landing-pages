# HP Mobile Detailing — $599 Highway Protection Package (PPF)

Built 2026-12-05 from the user's request: "create new landing page for hp detail, like https://shinesquad.getkoup.com/, same offer, structure same, content according to HP Details, use the HP Details logo (don't build the logo yourself), colors and design according to the logo".

## Client
Same client as `hp-details-ceramic-coating-499` (see its research.md for full notes and the site caveats).
- **Business:** HP Mobile Details LLC ("HP Mobile Detailing" on the logo)
- **Phone:** (682) 465-4893
- **Area:** Dallas–Fort Worth, TX. PPF is installed in their shop (like the coating). The exact shop address isn't supplied, so the page doesn't show one.
- **Hours:** Mon–Fri 8–6 · Sat 9–5 · Sun 10–3
- **Google:** 5.0 from 198 reviews (checked 2026-11-06)
- **PPF on their site:** hpdetails.com lists "Paint Protection Film — A screen protector for your car's paint" (homepage service card + footer link, checked 2026-12-05).

## Offer (same as Shine Squad, by the user's instruction)
**Highway Protection Package — $599**: front bumper, mirror caps, door edges and door cups in PPF + front windshield ceramic coating.
Film brand and warranty are not supplied, so the page makes **no** film-brand, self-healing or warranty claims (Shine Squad's Ultrashield/10-year copy was dropped).

## Structure (section by section against shine-squad-ppf-599)
| Shine Squad section | HP version | Copy source |
|---|---|---|
| Sticky topbar: logo, call, Get My Quote | Same, dark glass (HP's logo is a white circular badge) | HP logo + phone |
| Hero: photo + shade, badge, H1, $599 pill, inclusions card, bonus, sub, CTAs, form card | Same; Maybach photo from hpdetails.com; dark glass form card | Offer = user; sub = HP's "a screen protector for your car's paint" |
| Mobile photo band | Lime Maserati Ghibli outside the HP shop | hpdetails.com portfolio |
| Proof strip (3) | Installed in our shop (climate-controlled, insured) · 5.0 Google 198 reviews · Open 7 days | HP site FAQ ("How safe will my car be?"), Google listing, hours |
| Fit quiz (3 Qs → recommendation) | Same mechanics. Q3 changed to paint condition. Recommends Highway Package / + HP ceramic coating / paint correction first | HP's own service list: PPF, Ceramic Coating ("Incredible levels of gloss and easier maintenance"), Paint Correction ("Say goodbye to swirl marks") |
| Dark threats (3) | "DFW highways are hard on paint": chips, everyday scratches, windshield grime | Written from the offer's coverage; no HP source text (Shine Squad's wording not reused) |
| Centered $599 offer card | Same | Offer |
| CTA bar 1 | "A screen protector for your paint" | HP site |
| Why film: photo + 4 points | BMW M4 photo; high-hit spots · windshield coating included · all makes and models (exotic/luxury specialty) · done in our shop | Offer + HP site FAQ |
| Review marquee | 7 HP Google reviews, each with that reviewer's own photo | `hp-details-ceramic-coating-499/google-reviews.json` (verified 2026-11-06), exact excerpts |
| Process: 4 steps | Send form · We call within one business day · Bring it to our shop (no loaner, Uber/Lyft) · Drive off protected | HP site "What happens next?" + FAQ |
| CTA bar 2 | "Feel good in your car again" | HP homepage hero line |
| FAQ (6) | What is PPF · what's in $599 · shop or mobile · exotic only? · how safe · loaner | HP site FAQ (exotic, safety, loaner) + offer |
| Final CTA + logo | "Feel good in your car again", logo in a white circle | HP homepage |
| Footer | LLC name, DFW, phone, hours, Instagram/Facebook/site links | HP site + earlier HP research |

## Brand / design
- Logo: `assets/hp-logo.png` / `hp-logo.webp` / `favicon.png`, HP's own logo copied from `hp-details-ceramic-coating-499` (originally from hpdetails.com). Not redrawn.
- Colors from the logo: red `#BE1C1E` (hi `#FF5A5C`, deep `#8F1214`, text on light `#A3181A`), black `#0E0E10`, white, cool neutral `#F4F4F5`. Buttons are red with white text.
- Shine Squad's glass + motion system kept (Montserrat + Source Sans 3).

## Photos (assets/media/, WebP)
From hpdetails.com portfolio (cdn.prod.website-files.com/68ca414cacdb7f74fd47dd08/…), HP's own Instagram-captioned jobs:
- hero / hero-mobile: Maybach in a garage (`68caa953…_1 (2).jpg`)
- shop-maserati: lime Maserati outside the shop (`68cbf9aa…Maserati ready for the streets…`)
- range-rover: threats background (`68cbf948…Range rover ready to go home…`)
- bmw-m4: why-film banner (`68cbf9be…M4 ready for take off…`)
- step-mustang (`68caa9b2…_1 (9).jpg`), step-hp-van (HP van + Mustang, `68caa9c1…_1 (10).jpg`), step-camaro (`68cbf7db…SS ready to head back to Dallas…`), step-hp-shop (= story-hp-shop.webp from the $499 folder)
- quiz-camaro (`68cbf9d6…`), quiz-maserati (`68caa9cd…_1 (11).jpg`), quiz-challenger (`68cd4a70…_1 (4).jpg`)
Review photos in assets/reviews/ are each reviewer's own photo (from the $499 folder's verified set). No Shine Squad photos are used.

## CTA
GHL form in the hero card. **Preview stand-in:** HP's existing form `oGnO4LrgOwh6ZgCoFWTM` ("Ceramic Coating  - 499"), whose button reads "Get my $499 quote". It must be replaced with a $599 PPF form before going live. Confirmed submissions go to HP's shared thank-you page `https://hpdetails.getkoup.com/thank-you.html` (one thank-you per brand) with sessionStorage `hp-thank-you-offer=ppf-599`.

## Open items
1. New GHL form for the $599 PPF offer (fields Full Name → Phone → Car Details; paste `ghl-form.css`; button "Get my PPF quote ↗").
2. Shared thank-you: HP's main `thank-you.html` still says "$499 10-year ceramic coating" and isn't in the SosaaTintz layout. Per the shared thank-you rule, remove the price and add the `hp-thank-you-offer` back link before this page goes live.
3. Hosting: planned as `hpdetails.getkoup.com/ppf-599/` (decide: proxy from the $499 Netlify site, or merge into one HP folder/site).
4. Film brand / warranty, if HP wants them shown.
5. Tracking: none supplied.
