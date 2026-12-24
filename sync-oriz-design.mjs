import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Refresh only from an approved, generated @chirag127/oriz-design/static.css release.
const [source, expectedHash] = process.argv.slice(2);
if (!source || !/^[a-f0-9]{64}$/.test(expectedHash ?? '')) {
  throw new Error('Usage: node sync-oriz-design.mjs <generated-static.css> <approved-sha256>');
}
const stylesheet = await readFile(source);
const hash = createHash('sha256').update(stylesheet).digest('hex');
if (hash !== expectedHash) throw new Error(`Unapproved stylesheet hash: ${hash}`);
const assets = new URL('./site/assets/', import.meta.url);
await mkdir(assets, { recursive: true });
await writeFile(new URL('oriz-design.css', assets), stylesheet);
await writeFile(new URL('oriz-design.sha256', assets), `${hash}  oriz-design.css\n`);
console.log(`oriz-design.css: ${hash} (${stylesheet.length} bytes)`);
