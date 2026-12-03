# Black Sheep: $599 Highway Protection Package (PPF), Sunnyvale + Fremont

**Two location pages in this one folder** (user request 2026-12-03: "one for one location one for another location"):
| Path | Location | Phone | Thank-you redirect |
|---|---|---|---|
| `sunnyvale/` | 1155 Reed Ave Ste D, Sunnyvale, CA 94086 | (408) 915-1488 | https://blacksheep.getkoup.com/thank-you.html |
| `fremont/` | 2878 Prune Ave R, Fremont, CA 94539 | (408) 404-5965 | https://blacksheep.getkoup.com/thank-you-fremont.html |

The Fremont address and phone are the ones the user supplied for `black-sheep-ceramic-tint-299/` (address 2026-10-30, phone 2026-11-26). Same layout on both pages. Each subfolder is self-contained (own `assets/`, scripts). One Netlify site builds both (`build.mjs` → `dist/sunnyvale/`, `dist/fremont/`), per the one-folder rule for multi-location clients.

**Fremont copy differences:**
- Removed the Sunnyvale-studio-only claims: clean, well-lit studio; fully insured; 24/7 security; first certified installers in Sunnyvale; "Sunnyvale's #1".
- Uses "military-owned shop serving Fremont and the East Bay" instead.
- Quiz commute is "880 or 680".
- Photo captions and alt text name no location.

The rest of this file describes the Sunnyvale page; Fremont matches it except for the points above.

Built 2026-12-03 from the user's request: "similarly create landing page for blacksheep with same offer, use blacksheep logo and their design and keep the structure same". The structure is a section-for-section copy of `shine-squad-ppf-599/` (copied, not linked). The design and all copy come from Black Sheep's own site and their existing pages in this repo (`black-sheep-ppf/` and the other `black-sheep-*` pages).

## Client
- **Business:** Black Sheep Auto Detailing, military-owned
- **Address:** 1155 Reed Ave Ste D, Sunnyvale, CA 94086
- **Phone:** (408) 915-1488 (`tel:+14089151488`)
- **Website:** https://blacksheepautodetailing.com/
- **Google profile:** https://share.google/9e2gfD24Ua6pyx4op
- **Instagram:** https://www.instagram.com/blacksheep_autodetailing/
- **Service areas:** Sunnyvale, San Jose, Santa Clara, Fremont and the Bay Area
- **GHL location:** `gtMRJUK503ZFZoQA2iUy`

## Offer (same as the Shine Squad / 719 page, by the user's instruction)
**Highway Protection Package: $599**
- Front bumper PPF
- Mirror caps PPF
- Door edges PPF
- Door cups PPF
- Front windshield ceramic coating included

## Claims used (all from Black Sheep's site or existing pages)
- Military-owned.
- Over a decade of experience, from daily drivers to exotics.
- Factory-trained technicians.
- Clean, well-lit studio.
- Fully insured, with 24/7 security.
- One of the first certified installers in Sunnyvale for PPF, ceramic coating and ceramic tint.
- Premium self-healing film. No film brand is named, because none is verified.
- The 10-year PPF warranty applies to the High Traffic Areas and Full Body packages. For the $599 package, the FAQ says the warranty is confirmed with the quote.
- **No star rating or review count is shown**, because neither is verified.

## Packages in the quiz
1. **Highway Protection Package, $599:** covers the offer list above.
2. **High Traffic Areas:**
   - Front bumper, partial hood and partial fenders.
   - Wear-and-tear package: mirrors, door cups, door edges, trunk exit and lights.
   - 10-year warranty and aftercare kit.
3. **Full Body:**
   - Full hood, full body and headlights.
   - Ceramic coating on glass, plastic and rims.
   - 10-year warranty and aftercare kit.

## CTA
- **Form:** a quote form sits in the hero card. Every "Get My Quote" button jumps to it.
- **Phone:** the number is the secondary action in the header, hero, offer card, both CTA bars, the final CTA, the mobile sticky bar (round button) and the footer.
- **Forms:** one dedicated GHL form per location (see Open items 1 and `tracking.md`).
- **Thank-you page:** `ghl-thanks.js` sends confirmed submissions to the shared https://blacksheep.getkoup.com/thank-you.html. This follows the rule that each domain has one thank-you page with no price in it.

## Design (Black Sheep brand)
- **Logo:** `assets/black-sheep-original-logo.jpg`, the silver script on a black circle.
- **Colors:**
  - Black `#050506` and `#0A0A0D`.
  - Silver `#D6D8DB`, with highlight `#F4F5F7` and shadow `#B9BEC6`.
  - Light sections use `#F4F4F6`.
- **Buttons:** silver gradient pills with black text. On light sections and the silver CTA bars they switch to black pills.
- **Type:** Bebas Neue display and DM Sans body. Both are self-hosted, with licenses in `assets/fonts/`.

## Photos (all Black Sheep's own, copied from their other pages)
| Spot | Photo |
|---|---|
| Hero | `hero-ppf` (silver car on black) / `hero-ppf-mobile` |
| Mobile band | `corvette` |
| Threats background | `hero-detailing` |
| Why banner | `hero-ceramic` |
| Quiz results | `detail-corvette-white`, `detail-amg-matte`, `detail-ferrari` |
| Process steps | `mercedes-glc`, `vw-jetta`, `audi-wax-is-dead`, `bronco` |

## Reviews
- Eight Google review excerpts as shown on blacksheepautodetailing.com: Michelle Moore, Anthony Magana, Juan, Lupe Sanchez, Brent Restivo, Mike L, Erik Hernandez and Mikey Marroquin.
- They appear as text cards with initials, because there are no verified review photos.
- A link goes to their Google profile.

## Open items
1. ~~Dedicated GHL forms~~: supplied 2026-12-03. Sunnyvale `0vCMkw3hNDmu5lyR4CWc` (location `gtMRJUK503ZFZoQA2iUy`); Fremont `MHJuigj2ani0UCObvBWF` (location `FmAd0QLqa1tTJD2hp0EM`). Both styled with `ghl-form.css`. GHL sizes the frames to about 355px.
2. Tracking (GTM / Google Ads / CallRail): none added. The 30% PPF page's tracking is not copied unless the user asks.
3. Hosting: not deployed yet. The plan is one Netlify project (build `node build.mjs`, publish `dist`) serving `/sunnyvale/` and `/fremont/`, probably under `blacksheep.getkoup.com/ppf-599/` like the other Black Sheep service pages.
