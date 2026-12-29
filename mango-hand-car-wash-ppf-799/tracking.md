# Mango $799 Hood + Front Bumper PPF: tracking and lead capture

- **No tracking installed.** No Google Ads, GTM, GA or Meta pixel on this page; none was supplied. The shared thank-you page carries its own Google tags (`AW-17824235340`, `GTM-NWR5JN89`), so those load after a lead.

## Own form
- `lead-form.js` posts full name, phone, year, and make and model to `api/lead`, the Netlify function `netlify/functions/lead.mjs`.
- **Every lead goes to GHL.** There is no vehicle-year rule: the ads mention none. The $1,299 page sends only 2023 and newer.
- The contact is created or updated in Mango's GHL location `todSFcSuIugBi4Ef9kmv` with source `PPF Hood + Bumper (Meta) - 799` and Car Details (`0r1JpR1sTyShhunYqUOy`) as "2024 Nissan Murano".
- Tags added, without removing existing ones: `ppf`, `$799`, `website`, `799 website ppf`. The last one is for starting this offer's GHL workflow.
- A note on the contact holds the car and the ad's UTM values, fbclid and gclid.
- After a lead the visitor goes to the shared https://mango.getkoup.com/thank-you.
- If GHL fails, the lead is saved in Netlify Forms, list `ppf-799-saved-leads`, with the reason "ADD TO GHL BY HAND". Entries that fill the hidden spam field are saved there too and never reach GHL.
- A repeat lead who already has the `799 website ppf` tag does not start a "tag added" workflow again.
