# Netlify hosting — TM Cleansedrive mobile detailing ($20 off first detail, packages from $199)

- Project: `tm-cleansedrive-auto-detailing-199`
- Project ID: `695f00e7-d5f7-4a6d-bc93-46cc00690993`
- Dashboard: https://app.netlify.com/projects/tm-cleansedrive-auto-detailing-199
- Netlify URL: https://tm-cleansedrive-auto-detailing-199.netlify.app
- Custom domain configured: https://tmcleansedrive.getkoup.com (created 2026-12-08)
- Team: `sachita007`. Powered by Netlify badge disabled (`built_with_badge_enabled: false`).
- Manual deployments. Changes reach `main` through a GitHub PR before production deploy.

## External DNS (Hostinger, zone `getkoup.com`)

| Type | Name / host | Target | TTL |
| --- | --- | --- | --- |
| CNAME | tmcleansedrive | tm-cleansedrive-auto-detailing-199.netlify.app | default (14400) |

Add only this record. Don't change the nameservers or any other record. After the record resolves, Netlify issues the HTTPS certificate for `tmcleansedrive.getkoup.com`. The Netlify URL works without the DNS record.

**Status (2026-12-08):** CNAME added by the user in Hostinger and resolving publicly. Let's Encrypt certificate issued (expires 2027-03-08), HTTPS returns 200 and HTTP redirects to HTTPS.

## Production deploy

From this folder, after the approved source has merged into `main`:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site 695f00e7-d5f7-4a6d-bc93-46cc00690993
```

`build.mjs` copies only `index.html`, `thank-you.html`, `page.css`, the two scripts and the `assets/` files they reference. Research, tracking, hosting notes and `ghl-form.css` are not published.
