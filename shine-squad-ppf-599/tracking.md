# Tracking — shine-squad-ppf-599

No tracking has been supplied for this page yet. Nothing from any other client has been copied in.

| Item | Value | Status |
|---|---|---|
| GTM container | — | not supplied |
| Google Ads tag / conversion | — | not supplied |
| Meta pixel | — | not supplied |
| GHL form | `bRKceiIOFJPVb6HWbUvM` (“Highway Protection  - 599”), location `q4l6gQNWJNK9YrvaomdH` | supplied by the user 2026-12-03; inline in the hero card; `ghl-thanks.js` sends confirmed submissions (`set-sticky-contacts` from this frame + location) to `thank-you.html` |
| Call link | `tel:+19709006054` | confirmed by the user 2026-12-03. Get My Quote stays the main button; the number is the secondary action in the header, hero, offer card, both CTA bars, final CTA, mobile sticky bar (round call button), footer and slow-form fallback (user asked for it back, 2026-12-03) |

`site.js` pushes quiz events (`quiz_start`, `quiz_answer`, `quiz_complete`, `quiz_apply`, `quiz_restart`) `quote_cta_click` and `call_click` to `window.dataLayer`. These do nothing until a GTM container is added.
