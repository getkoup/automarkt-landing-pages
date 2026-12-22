# Tint Lab $199 Nano Ceramic Tint: Netlify hosting

The existing `tintlab.getkoup.com` proxy serves these pages for `jersey-village`, `memorial` and `galleria`.

| Public path | Source folder | Confirmation | Meta Pixel |
|---|---|---|---|
| `/<location>/cc/` | `tint-lab-nano-ceramic-tint-199/<location>/` | Call and directions | Location-specific |
| `/<location>/cc/199/` | `tint-lab-<location>-cc-199/` | Book Now and optional $99 front windshield | None |
| `/<location>/tint-299/` | `tint-lab-<location>-tint-299/` | Call and directions | Location-specific |

All versions use a local `thank-you.html` beside the landing page. Use the trailing slash for campaign URLs. The older site's shared `/thank-you` is separate.

- Own Netlify project `tint-lab-nano-ceramic-tint-199`, site ID `4f82a830-b3a0-42c7-a040-420eae59f88b`, badge disabled. `dist/<location>/` is served at `/<location>/`.
- `tintlab.getkoup.com` belongs to the `tint-lab` project; its `_redirects` proxies `/<location>/cc/*` and `/<location>/tint-299/*` here. Changing those rules needs a redeploy of that project.

## Release
Merging does not deploy. Run the following commands from this folder in a complete, synced checkout after the PR merges. The site build copies each standalone booking page and its own assets into `dist/<location>/199/`. It also copies each $299 page into `dist/<location>/tint-299/`. Deploy all nine pages together.

```sh
node build.mjs
netlify deploy --prod --no-build --dir dist --functions netlify/functions --site 4f82a830-b3a0-42c7-a040-420eae59f88b
```

Include `--functions` for the booking pages. The proxy forwards `/<location>/cc/199/api/addon` to `/<location>/199/api/addon`, which `dist/_redirects` routes to the `addon` function. The function reads the three `TINTLAB_GHL_TOKEN_*` environment variables set on this Netlify project (see tracking.md).
