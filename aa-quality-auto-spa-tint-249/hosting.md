# A&A Quality $199 tint: hosting

Target: https://aaquality.getkoup.com/tint/ (price-free path, so future price changes don't need a new URL). The old https://aaquality.getkoup.com/249-tint/ 301-redirects here.

1. This folder is its own Netlify project, `aa-quality-auto-spa-tint-249`. To deploy, run `node build.mjs`, then `netlify deploy --prod --no-build --dir dist --site <id>`.
2. aaquality.getkoup.com is served by the $299 Netlify site (aa2c32b2-55d5-45e4-8bc2-fce95b8d2128). That site's `aa-quality-auto-spa-tint-299/_redirects` proxies `/tint/*` to this project and redirects `/249-tint/*` to `/tint/`. Redeploy the $299 site with only its public files plus `_redirects`.
3. After a form submit, leads go to the shared, offer-free thank-you page `https://aaquality.getkoup.com/thank-you.html`, which the $299 site serves. This folder has no thank-you page of its own.
4. An inline script in index.html adds the trailing slash. Netlify ignores trailing slashes when matching rules, so a slash redirect rule would loop.
5. No DNS change is needed. Merging to main does not deploy; both projects are manual CLI deploys.
