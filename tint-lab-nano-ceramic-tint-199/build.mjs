// Package only the public files of each location page into dist/<location>/.
// Notes and ghl-form.css are never published.
import { readdir, mkdir, rm, copyFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(root, 'dist');
await rm(output, { recursive: true, force: true });
let count = 0;
for (const location of ['jersey-village', 'memorial', 'galleria']) {
  for (const folder of ['', 'assets']) {
    const from = resolve(root, location, folder);
    const to = resolve(output, location, folder);
    await mkdir(to, { recursive: true });
    for (const entry of await readdir(from, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      await copyFile(resolve(from, entry.name), resolve(to, entry.name));
      count++;
    }
  }
}
// Each page's api/addon goes to the add-on function (netlify/functions/addon.mjs).
await writeFile(resolve(output, '_redirects'),
  ['jersey-village', 'memorial', 'galleria'].map(location => `/${location}/api/addon  /.netlify/functions/addon  200!`).join('\n') + '\n');
console.log(`Packaged ${count} public files in ${output}`);
