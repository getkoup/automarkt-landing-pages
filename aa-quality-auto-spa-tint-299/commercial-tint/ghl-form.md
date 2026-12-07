# GHL form setup: A&A commercial window tint (up to 30% off)

How to build the GoHighLevel form so it looks like the glass form on
`aaquality.getkoup.com/commercial-tint/`. The page draws the frosted-glass
card; the GHL form sits inside it and must stay transparent.

## 1. Build the form in GHL

Sites → Forms → Builder → new form, e.g. **"Commercial Tint - 30% off"**.

| # | Field | Type | Required | Placeholder |
|---|---|---|---|---|
| 1 | Full Name | Full Name (standard) | yes | Your name |
| 2 | Phone | Phone (standard) | yes | (832) 555-0123 |
| 3 | Business name and city | Single line (custom) | yes | e.g. Main St Dental, Richmond |

- Keep it to these 3 fields. Every extra field lowers conversions. Window sizes, glass type and film choice are covered at the on-site consultation.
- If you need SMS/terms consent, add GHL's own consent checkbox; the CSS keeps it readable.
- **Submit button text:** `Claim up to 30% off ↗`

## 2. Paste the custom CSS

Form builder → **Styles & Options** (the paint-brush panel) → **Custom CSS**:

1. Select ALL the existing CSS in the box and delete it.
2. Paste the whole of [`ghl-form.css`](ghl-form.css) (CSS only, no `<style>` tags).
3. **Save**, then **Publish**.

Leave GHL's own style options at their defaults (the CSS overrides them).
Do not set a background colour, border or padding on the form in the GHL
style panel, or it will draw a box inside the glass card.

### What the CSS does

| Part | Look |
|---|---|
| Form background | Transparent: the page's frosted-glass card shows through |
| Labels | 12px bold, near-white `#e8ecf5` |
| Fields | Clear glass: white 8% fill, white 22% border, 14px corners, white text |
| Field focus | Gold border `#f6dc96` + soft gold ring |
| Phone field | Flag and country-code picker kept, dark dropdown |
| Submit button | Polished gold gradient, **12px rounded rectangle (not a pill)**, slow light sweep, lifts on hover |
| Consent / help text | 11px muted grey-blue, never hidden |
| Errors | Soft red `#ffb4b4` (readable on dark glass) |
| Autofill | Stays dark glass instead of turning yellow |

Font: Manrope if available, otherwise Arial. The CSS deliberately does not
`@import` Google Fonts, because that slows down how fast the form appears.

## 3. Form settings

- **On submit:** redirect to `https://aaquality.getkoup.com/thank-you.html`
  (the shared A&A thank-you page: no price, no back link).
  The page's `ghl-thanks.js` also forces this redirect after a successful submit.
- Turn off GHL's own "thank you message" so it doesn't flash first.

## 4. Send us the form

Send the **form ID** (or the embed code from Integrate → Embed). We then:

1. Replace the two placeholder forms (hero card + bottom quote card) with the GHL embed.
2. Pre-wrap the iframe so `form_embed.js` doesn't reload it, and add the loading skeleton.
3. Test a real submission → lead in GHL → lands on the thank-you page.
4. Log the form ID in `tracking.md` and the README.

## Quick check after publishing

- [ ] No white box or border behind the fields
- [ ] Fields are see-through, text is white
- [ ] Button is gold with square-ish corners (not round ends)
- [ ] Phone flag dropdown opens and is readable
- [ ] Error messages are readable when submitting empty
- [ ] Submit lands on `aaquality.getkoup.com/thank-you.html`
