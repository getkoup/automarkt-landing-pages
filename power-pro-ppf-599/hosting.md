# Netlify hosting — Power Pro Studios front bumper PPF

- Project: `power-pro-ppf-599`
- Project ID: `43236a64-0263-4a70-b722-bb61f5f5c893`
- Dashboard: https://app.netlify.com/projects/power-pro-ppf-599
- Netlify URL: https://power-pro-ppf-599.netlify.app
- **Public URL: https://powerpro.getkoup.com/front-bumper/** — served by the `power-pro-ceramic-coating-599` Netlify project, whose `_redirects` proxies `/front-bumper/*` to this project. `/fornt-bumper` 301-redirects there.
- Team: `sachita007`. Powered by Netlify badge disabled (`built_with_badge_enabled: false`).
- Manual deployments. Changes reach `main` through a GitHub PR before production deploy.
- No DNS change needed: `powerpro.getkoup.com` already points to the ceramic project.
- The page adds a trailing slash when opened as `/front-bumper` (keeps query strings), because its asset paths are relative.

## Production deploy

From this folder, after the approved source has merged into `main`:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site 43236a64-0263-4a70-b722-bb61f5f5c893
```

`build.mjs` copies only the two pages, the two form scripts and the `media/` files they reference. Research, tracking, hosting notes and `ghl-form.css` are not published.
