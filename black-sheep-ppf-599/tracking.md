# Tracking: black-sheep-ppf-599 (sunnyvale/ + fremont/)

**No tracking installed yet.** These pages are for **Meta ads** (user, 2026-12-03). Add the Meta pixel only when the user supplies it.

The Black Sheep 30% PPF page (`black-sheep-ppf/`) has its own GTM, Google Ads and CallRail. They are **not** copied here, because tracking is per page. Add them only if the user asks.

## In place
| What | Value | Where |
|---|---|---|
| GHL form, Sunnyvale | `0vCMkw3hNDmu5lyR4CWc` "Highway Protection - 599", location `gtMRJUK503ZFZoQA2iUy` (supplied 2026-12-03) | `sunnyvale/index.html` hero form card |
| GHL form, Fremont | `MHJuigj2ani0UCObvBWF` "Highway Protection -599", location `FmAd0QLqa1tTJD2hp0EM` (supplied 2026-12-03; location read from the published widget, same Fremont location as `black-sheep-ceramic-tint-299`) | `fremont/index.html` hero form card |
| Thank-you redirect, Sunnyvale | https://blacksheep.getkoup.com/thank-you.html | `sunnyvale/ghl-thanks.js` |
| Thank-you redirect, Fremont | https://blacksheep.getkoup.com/thank-you-fremont.html | `fremont/ghl-thanks.js` |
| dataLayer events | `quote_cta_click`, `call_click`, `quiz_start`, `quiz_answer`, `quiz_complete`, `quiz_apply`, `quiz_restart` | `site.js`; they reach a tag manager only after one is added |
