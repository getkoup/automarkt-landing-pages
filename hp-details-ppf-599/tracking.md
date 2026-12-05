# Tracking — hp-details-ppf-599

No tracking has been supplied for this page yet. Nothing from any other client has been copied in.

| Item | Value | Status |
|---|---|---|
| GTM container | — | not supplied |
| Google Ads tag / conversion | — | not supplied |
| Meta pixel | — | not supplied |
| GHL form | `oGnO4LrgOwh6ZgCoFWTM` (“Ceramic Coating  - 499”, HP's existing form) | **preview stand-in only**: replace with the $599 PPF form before going live (iframe src/id/data-* in `index.html` and `formId` in `ghl-thanks.js`). `ghl-thanks.js` sends confirmed submissions to `https://hpdetails.getkoup.com/thank-you.html` |
| Call link | `tel:+16824654893` | HP's number, same as the $499 page |

`site.js` pushes `quiz_start`, `quiz_answer`, `quiz_complete`, `quiz_apply`, `quiz_restart`, `quote_cta_click` and `call_click` to `window.dataLayer`. These do nothing until a GTM container is added.
