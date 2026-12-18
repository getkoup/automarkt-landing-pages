# Tint Lab $199 Nano Ceramic Tint: Netlify hosting

- Public URLs (paths chosen by the user 2026-12-16): https://tintlab.getkoup.com/jersey-village/cc/, https://tintlab.getkoup.com/memorial/cc/, https://tintlab.getkoup.com/galleria/cc/
- Each location has its own thank-you page at `<location>/cc/thank-you.html`. The shared `/thank-you` belongs to the older pages and carries Google tags; it is not used here.
- Own Netlify project `tint-lab-nano-ceramic-tint-199`, site ID `4f82a830-b3a0-42c7-a040-420eae59f88b`, badge disabled. `dist/<location>/` is served at `/<location>/`.
- `tintlab.getkoup.com` belongs to the `tint-lab` project; its `_redirects` proxies `/<location>/cc/*` here. Changing those rules needs a redeploy of that project.

## Release
Merging does not deploy. After the PR merges, from this folder:

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --functions netlify/functions --site 4f82a830-b3a0-42c7-a040-420eae59f88b
```

`--functions` is required: the thank-you pages' windshield add-on calls the `addon` function. `build.mjs` writes `dist/_redirects`, sending `/<location>/api/addon` to it. The function reads the three `TINTLAB_GHL_TOKEN_*` environment variables set on this Netlify project (see tracking.md).
