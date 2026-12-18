// Assemble the two independent Tint Lab offers under the existing /<location>/cc/* proxy.
import { cp, mkdir, rm, copyFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(root, 'dist');
await rm(output, { recursive: true, force: true });
const files = ['index.html', 'thank-you.html', 'ghl-thanks.js', 'page.css', 'site.js',
  'review-variants.css', 'review-variants.js'];
const redirects = [];

async function packagePage(source, destination, publicFiles) {
  await mkdir(destination, { recursive: true });
  for (const file of publicFiles) {
    await copyFile(resolve(source, file), resolve(destination, file));
  }
  await cp(resolve(source, 'assets'), resolve(destination, 'assets'), { recursive: true });
}

for (const location of ['jersey-village', 'memorial', 'galleria']) {
  const destination = resolve(output, location);
  await packagePage(resolve(root, location), destination, files);
  const bookingPage = resolve(dirname(root), `tint-lab-${location}-cc-199`);
  await packagePage(bookingPage, resolve(destination, '199'), [...files, 'booking.js']);
  redirects.push(`/${location}/199/api/addon  /.netlify/functions/addon  200!`);
}
await writeFile(resolve(output, '_redirects'), redirects.join('\n') + '\n');
console.log(`Packaged both versions for all three Tint Lab locations in ${output}`);
