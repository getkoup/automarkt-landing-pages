# Shine Squad $599 Ceramic Coating: Netlify hosting

- Public URL: https://shinesquad.getkoup.com/cc/ (path chosen by the user 2026-12-16). `/ceramic-coating/` redirects there.
- Thank-you page: https://shinesquad.getkoup.com/cc/thank-you.html
- Own Netlify project `shine-squad-ceramic-coating-599`, site ID `67fd1a7e-f58f-4043-852b-972b499193f7`, https://shine-squad-ceramic-coating-599.netlify.app/. Badge disabled.
- `shinesquad.getkoup.com` belongs to the `shine-squad-ppf-599` project; its `netlify.toml` proxies `/cc/*` here. Changing that rule needs a redeploy of that project.

## Release
Merging does not deploy. After the PR merges, from this folder:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --site 67fd1a7e-f58f-4043-852b-972b499193f7
```
