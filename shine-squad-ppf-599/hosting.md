# Netlify hosting — Shine Squad Highway Protection Package (PPF $599)

- Project: `shine-squad-ppf-599`
- Project ID: `1b5586a1-ee48-4c67-ab10-9625af09924e`
- Dashboard: https://app.netlify.com/projects/shine-squad-ppf-599
- Netlify URL: https://shine-squad-ppf-599.netlify.app
- Custom domain configured: https://shinesquad.getkoup.com (created 2026-12-03)
- Team: `sachita007`. Powered by Netlify badge disabled (`built_with_badge_enabled: false`).
- Manual deployments. Changes reach `main` through a GitHub PR before production deploy.

## External DNS (Hostinger, zone `getkoup.com`)

| Type | Name / host | Target | TTL |
| --- | --- | --- | --- |
| CNAME | shinesquad | shine-squad-ppf-599.netlify.app | default (14400) |

Add only this record. Don't change the nameservers or any other record. After the record resolves, Netlify issues the HTTPS certificate for `shinesquad.getkoup.com`. The Netlify URL works without the DNS record.

**Status:** the user added the record on 2026-12-03. It resolves publicly, Netlify issued the Let's Encrypt certificate the same day, and http:// redirects to https://shinesquad.getkoup.com/.

## Production deploy

From this folder, after the approved source has merged into `main`:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site 1b5586a1-ee48-4c67-ab10-9625af09924e
```

`build.mjs` copies only the two pages, `thank-you.css`, the three scripts and the `assets/` files they reference (including the review photos named in `site.js`). Research, tracking, hosting notes and `ghl-form.css` are not published.

## /cc proxy (2026-12-16)

`netlify.toml` proxies `shinesquad.getkoup.com/cc/*` to the `shine-squad-ceramic-coating-599` project and redirects `/ceramic-coating/*` to `/cc/`. No PPF page changed.
