// Package only public static page files; no framework or dependencies are needed.
// research.md, tracking.md and ghl-form.css are never published.
// Run by the parent build.mjs, which places this dist/ at /ppf/ on hpdetails.getkoup.com.
import { readFile, mkdir, rm, copyFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(root, 'dist');
// No thank-you page here: every HP page redirects to the brand's shared hpdetails.getkoup.com/thank-you.html.
const code = ['index.html', 'site.js', 'form-ui.js', 'ghl-thanks.js'];
const text = (await Promise.all(code.map(f => readFile(resolve(root, f), 'utf8')))).join('\n');
// Every assets/... path referenced from the pages, the stylesheet or site.js (src, href, srcset, url(), JS strings).
const assets = [...new Set([...text.matchAll(/assets\/[A-Za-z0-9._\/-]+\.(?:webp|png|jpe?g|svg|mp4|woff2?)/g)].map(m => m[0]))];
// site.js builds review photo paths as 'assets/reviews/' + file name.
const reviews = [...text.matchAll(/img: '(review-[a-z0-9-]+\.webp)'/g)].map(m => `assets/reviews/${m[1]}`);
const files = [...code, ...assets, ...reviews];
await rm(output, { recursive: true, force: true });
for (const file of files) {
  await access(resolve(root, file)); // fail the build on a missing file
  const destination = resolve(output, file);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(resolve(root, file), destination);
}
console.log(`Packaged ${files.length} public files in ${output}`);
