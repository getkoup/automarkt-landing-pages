# HP Mobile Detailing — Netlify hosting

Requested hostname: https://hpdetails.getkoup.com/

One Netlify site serves every HP page:

- `/` is the $499 ceramic coating page (this folder).
- `/thank-you.html` is the shared thank-you page for all HP pages (no price, no back link).
- `/ppf/` is the $599 Highway Protection Package (PPF) page, from the `ppf/` subfolder. `build.mjs` runs `ppf/build.mjs` and copies its output to `dist/ppf/`. The URL has no price so it stays the same if the offer changes.

## Netlify project

- Project: `hp-details-ceramic-coating-499`.
- Site ID: `e90850aa-5807-4e8c-925d-cfc733f7b7e2`.
- Team: `sachita007`.
- Default URL: https://hp-details-ceramic-coating-499.netlify.app/
- Custom domain assigned: https://hpdetails.getkoup.com/
- Admin: https://app.netlify.com/projects/hp-details-ceramic-coating-499
- Powered by Netlify badge disabled through the site API (`built_with_badge_enabled: false`), verified 2026-11-06.
- Pretty URLs disabled so `/thank-you.html` is served directly.
- Manual deployment of merged, synced `main`, through the GitHub PR workflow.
- Initial production deploy `6aece2bb036f71ad7a3a42c6` (2026-11-06) from merge `eec862b` of PR #51.
- Custom-domain CNAME added by the user and verified 2026-11-06: authoritative DNS and 1.1.1.1 resolve to Netlify; HTTPS returns 200 with a valid certificate.
- `_headers` caches `/assets/*` for 7 days (CSS/JS 1 hour). Asset names are not hashed, so rename an image when replacing it.

## External DNS (Hostinger, getkoup.com zone)

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| CNAME | hpdetails | hp-details-ceramic-coating-499.netlify.app | 14400 |

The user adds this record; the agent makes no DNS account changes. Netlify issues the Let's Encrypt certificate after the record resolves. Preserve unrelated mail records and domain settings.

Official DNS guidance: https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/

## Production command

After the source PR merges and local main is fast-forwarded, from this client folder:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site e90850aa-5807-4e8c-925d-cfc733f7b7e2 --json
```

`build.mjs` packages only public page files (index, thank-you, CSS, JS and referenced assets). Research, tracking notes, review JSON and GHL CSS handoff are excluded.
