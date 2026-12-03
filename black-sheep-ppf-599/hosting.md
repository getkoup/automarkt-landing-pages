# Black Sheep $599 Highway Protection Package: hosting

- **Public URLs:**
  - https://blacksheep.getkoup.com/ppf-599/sunnyvale/
  - https://blacksheep.getkoup.com/ppf-599/fremont/
- **Paths:** chosen by the user on 2026-12-03 ("make it live like this /ppf-599/sunnyvale/ /ppf-599/fremont"). The pages are for Meta ads.
- **Netlify project:** its own project `black-sheep-ppf-599` (team `sachita007`), site ID `b4b58c41-765e-4393-8ff1-4cb0c7184419`, https://black-sheep-ppf-599.netlify.app. Created 2026-12-03 with `pretty_urls` off. One site serves both locations (`/sunnyvale/` and `/fremont/`), following the one-folder rule for multi-location clients.
- **Proxy:** `blacksheep.getkoup.com` belongs to the `black-sheep-ceramic-tint-299` project. Its `netlify.toml` proxies `/ppf-599/*` to this project, the same way it handles `/ppf-30/`.
- **Trailing slash:** each `index.html` adds the trailing slash itself, because the relative assets depend on it. `pretty_urls` is off so Netlify never redirects to the `*.netlify.app` host.
- **Thank-you pages:**
  - Sunnyvale submits go to https://blacksheep.getkoup.com/thank-you.html.
  - Fremont submits go to https://blacksheep.getkoup.com/thank-you-fremont.html.

## Release
After the PR merges and local `main` is synced, run this from this folder:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site b4b58c41-765e-4393-8ff1-4cb0c7184419 --json
```

When the proxy rule changes, also redeploy `black-sheep-ceramic-tint-299` (see its hosting.md).

## Local preview
Run `python3 -m http.server 8800 --bind 127.0.0.1` from this folder, then open http://127.0.0.1:8800/sunnyvale/ or http://127.0.0.1:8800/fremont/.

## Live since 2026-12-03
- PR #114 merged and deployed from synced `main` (a98eb02).
- `black-sheep-ppf-599` deploy `6b11851f30c4ae7b0111ea2f`; the tint project was redeployed for the proxy (deploy `6b11852f350eabd2c6df9509`).
- Verified on blacksheep.getkoup.com:
  - Both paths load, with and without the trailing slash; the pages add the slash themselves.
  - Images, fonts and both GHL forms load (frames sized to 355px) with no overflow at 1440px and 390px.
  - `research.md` returns 404.
  - `/`, `/ppf-30/` and both thank-you pages still return 200.
- No test lead submitted.
