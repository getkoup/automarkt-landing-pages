// Package only the public static files of each location page; no framework or dependencies are needed.
// research.md, tracking.md and ghl-form.css are never published.
// Output: dist/sunnyvale/ and dist/fremont/. Thank-you pages are Black Sheep's existing ones (ghl-thanks.js).
import { readFile, mkdir, rm, copyFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(root, 'dist');
const LOCATIONS = ['sunnyvale', 'fremont'];
const code = ['index.html', 'site.js', 'form-ui.js', 'ghl-thanks.js'];
await rm(output, { recursive: true, force: true });
let count = 0;
for (const loc of LOCATIONS) {
  const dir = resolve(root, loc);
  const text = (await Promise.all(code.map(f => readFile(resolve(dir, f), 'utf8')))).join('\n');
  // Every assets/... path referenced from the page or site.js (src, href, srcset, url(), JS strings).
  const assets = [...new Set([...text.matchAll(/assets\/[A-Za-z0-9._\/-]+\.(?:webp|png|jpe?g|svg|mp4|woff2?|ttf)/g)].map(m => m[0]))];
  const files = [...code, ...assets, 'assets/fonts/bebas-neue-license.txt', 'assets/fonts/dm-sans-license.txt'];
  for (const file of files) {
    if (file.includes('..') || file.startsWith('/')) throw new Error(`Invalid path: ${file}`);
    await access(resolve(dir, file)); // fail the build on a missing file
    const destination = resolve(output, loc, file);
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(resolve(dir, file), destination);
  }
  count += files.length;
}
console.log(`Packaged ${count} public files for /${LOCATIONS.join('/ + /')}/ in ${output}`);
