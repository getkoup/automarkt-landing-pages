# TM Cleansedrive: Mobile Auto Detailing · $20 Off First Detail

Built 2026-12-08 on branch `tm-cleansedrive-auto-detailing-199`. Hosted on Netlify at https://tmcleansedrive.getkoup.com (see `hosting.md`).

## Brief
- **Client:** TM Cleansedrive (TMCleansedrive LLC), mobile car detailing, Melbourne, FL. Owner-operated by Pier. No shop address: fully mobile.
- **Contact:** (321) 485-7443 (call or text) · tmcleansedrive03@gmail.com · Mon–Sat 9 AM – 6 PM.
- **Website:** https://www.tmcleansedrive.com/ (Odoo site) · Instagram https://www.instagram.com/tmcleansedrive/
- **Offer:** "First Detail $20 Off". The original brief (2026-12-08) also said "Packages Starting at $199"; the user removed the $199 line on 2026-12-09, so the page states only $20 off.
- **Service area:** all of Brevard County: Melbourne, West Melbourne, Palm Bay, Viera, Rockledge, Cocoa, Merritt Island, Satellite Beach, Indialantic, Melbourne Beach, Indian Harbour Beach (11 cities).
- **Audience:** Brevard County car owners who want a detail at home or work without driving to a shop.
- **Selling points (client's own):** we come to you · no deposit, pay when it's done · clear upfront prices · 4.9★ from 101 Google reviews · fully insured · on time and professional.
- **CTA:** enquiry form in the hero and lower card (GHL form to come) + call/text.

## Packages and prices (added 2026-12-09 at the user's request)
The page lists the client's published packages, copied word for word from `/pricing-plans-full-detail`, `/interior-detailing-prices` and `/pricing-plans-exterior` (fetched 2026-12-09). Full detail is the focus: Standard $225/$250/$275, Premium $290/$315/$340, Elite $399/$425/$450 (coupe-sedan / mid SUV / large SUV-truck). Interior-only (Standard $150/$175/$200, Premium $225/$250/$275) and exterior-only (Wash & Wax $90/$115/$130, Clay & Seal $200/$225/$250, Paint Enhancement $399/$450/$500) sit in two collapsed "View packages" cards. Left out on purpose: maintenance plans (existing clients only) and the $699 ceramic coating upsell. If the client changes prices on their site, this page must be updated by hand. Phone on the page is (321) 485-7443, changed from (352) 696-4860 on 2026-12-23 at the user's request (it was also briefly (321) 389-0972 on 2026-12-09, reverted the same day). Still unconfirmed: whether "first detail" means new customers only.

## Structure
Copied from `aa-quality-auto-spa-tint-299/auto-detailing` (itself the Black Sheep auto-detailing layout) section by section: offer ribbon, header, photo hero with offer badge + form card, trust strip, services (4 cards), process (4 steps), explainer split, gallery (5), why choose (6), reviews carousel, lower quote card, FAQ, location card, footer. Changes for this client:
- Recoloured to TM Cleansedrive's black and teal (website primary `#0498b3`, dark `#0c0c0c` / `#011316`); brighter teal `#1fb8d3` on dark backgrounds for contrast.
- Font: IBM Plex Sans (the heading font on tmcleansedrive.com), self-hosted variable woff2, OFL licence in `assets/`.
- The "Visit the shop" card became "Where we serve" with the 11 city chips, because the business is mobile and has no address.

## Content sources (all the client's own website, fetched 2026-12-08)
- Home: headline, lede, trust stats, services, how it works, why choose us, reviews, FAQ, areas, hours.
- `/pricing-plans-full-detail`, `/interior-detailing-prices`, `/pricing-plans-exterior`: what each package includes, durations (2–3 h Standard, ~3 h Premium, 4–5 h Elite), stain and pet-hair answer, protection up to 12 months.
- `/about-us`: owner-operated by Pier, "detailing that fits your day", on time and professional, reviews (Stacey D., Carolann C.).
- `/areas-we-serve`: city list.
- Reviews: six 5-star Google reviews as published on the client's site (Chloe B., Pamela M., Armond S., Carolann C., Stacey D. (last sentence trimmed), Jason C.).
- Rating "4.9 from 101 Google reviews" is the figure on the client's site. It was not checked on Google directly (Google blocks automated fetches; a web search only surfaced a MapQuest listing). Review link on the page: the same Google search link the client's site uses.

## Images (client website, downloaded 2026-12-08, converted to WebP)
All are the client's own job photos; none are stock or AI.
- `hero-driveway-wide.webp` / `hero-driveway-tall.webp` and `driveway-bmw.webp`: silver BMW coupe in a paver driveway (site image 2658). The source is a 1080x1920 phone photo, so the wide desktop hero is a crop upscaled to 1774px; it sits under a dark overlay but a real landscape photo from the client would be sharper.
- `detail-suv-driveway.webp` (2661, Lincoln SUV), `detail-interior-suv.webp` (2669), `detail-red-gloss.webp` (2660), `detail-interior-console.webp` (2656), `detail-4runner.webp` (2655), `detail-interior-door.webp` (2654).
- `logo.webp`: the round badge cropped from the website logo, which is only 120x120. It is fine at header size; ask the client for a high-resolution logo.
- `glass-blur.webp`: tiny blurred copy of the hero, used under the lower glass form card.

## Pending
- **GHL form:** `kHmRyuBxw18EnrKEJ2Np` ("Detailing (Google) - $20 off", with a Package dropdown since 2026-12-09; earlier forms `6SIsdahwboqgE0FiAU9j` and the copy `JkVdORXNs915FSnZugtA` are no longer embedded) ("Detailing (Google) - $20 off") embedded in both cards on 2026-12-08 with the custom CSS from `ghl-form.css` already applied in GHL. `thank-you.html` + `ghl-thanks.js` added the same day (redirect verified on the live domain 2026-12-08 with a mocked GHL success message; no real test lead submitted yet). Still to do: set the form's default phone country to US in GHL (the preview showed a geo-detected flag).
- **Tracking:** none supplied yet (see `tracking.md`).
- **Hosting / domain:** Netlify project + `tmcleansedrive.getkoup.com`; the Hostinger CNAME is the user's to add (see `hosting.md`).
