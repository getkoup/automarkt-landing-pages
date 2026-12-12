# Mango $399 10-Year Ceramic Coating (Meta): Netlify hosting

Same setup as the other Mango offer pages (`tint-199`, `ceramic-coating-399`, `ppf-1299`).

- Public URL (path chosen by the user 2026-12-10): https://mango.getkoup.com/cc-399/
- Thank-you page: https://mango.getkoup.com/cc-399/thank-you.html
- Own Netlify project `mango-hand-car-wash-cc-399` (team `sachita007`), site ID `beed7bbb-e779-4f25-8fe2-286fc53c686a`, https://mango-hand-car-wash-cc-399.netlify.app/. `built_with_badge_enabled` is false (set through the API). The folder's own name was not available as a Netlify project name.
- `mango.getkoup.com` belongs to the `mango-hand-car-wash-99` project. Its `netlify.toml` carries this rule:

```toml
# $399 10-Year Ceramic Coating (Meta) lives in its own Netlify project.
[[redirects]]
  from = "/cc-399/*"
  to = "https://mango-hand-car-wash-cc-399.netlify.app/:splat"
  status = 200
  force = true
```

- `index.html` adds the trailing slash on `/cc-399`, keeping the query string and hash. Relative assets and the `thank-you.html` redirect depend on it.
- The Google version of this offer stays at `/ceramic-coating-399/` in its own project; nothing is shared with it.

## Release
Merging to `main` does not deploy. After the GitHub PR merges and local `main` is synced, from this folder:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site beed7bbb-e779-4f25-8fe2-286fc53c686a --json
```

`dist/` holds only `index.html`, `thank-you.html`, their CSS/JS/images/fonts and the font licenses. Notes and build tooling stay out of it.

A change to the proxy rule needs a redeploy of the $99 project (see `mango-hand-car-wash-99/hosting.md`).

## Local preview
`python3 -m http.server 8823 --bind 127.0.0.1` from the repo root, then http://127.0.0.1:8823/mango-hand-car-wash-ceramic-coating-399-meta/

## Forms and confirmation
- GHL form `u0mA08y94UG8ZhCrMDHh` in the hero and lower cards. Successful submissions go to this project's own `thank-you.html`, so the page does not depend on the $99 project's thank-you page.
- Meta Pixel `861708163241145` on both pages; no Google tags (see `tracking.md`).
