# Mango $799 Hood + Front Bumper PPF: hosting

Same setup as the $1,299 page:

- Public URL: https://mango.getkoup.com/799-ppf/
- Own Netlify project `mango-hand-car-wash-ppf-799` (team `sachita007`), site ID `a3a87b73-ed33-4ea4-bb58-94ecda5b0104`, https://mango-hand-car-wash-ppf-799.netlify.app. Badge off, form detection on.
- `mango.getkoup.com` belongs to the `mango-hand-car-wash-99` project. Its `netlify.toml` proxies `/799-ppf/*` to this project.
- `index.html` adds the trailing slash on `/799-ppf`, keeping the query string and hash. Relative assets and `api/lead` depend on it.
- `MANGO_GHL_TOKEN` (production context) is the same token the $1,299 project uses: GHL private integration "Mango PPF 1299 website" in Mango's sub-account, View Contacts and Edit Contacts only. If it is rotated, update both projects. Never put it in Git or the page.

## Release
After the GitHub PR merges and local `main` is synced, from this folder:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --functions netlify/functions --site a3a87b73-ed33-4ea4-bb58-94ecda5b0104 --json
```

Without `--functions` the form breaks.

## GHL workflow
The workflow that handles these leads needs the trigger Contact Tag, tag added, `799 website ppf`.
