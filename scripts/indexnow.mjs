#!/usr/bin/env node
/**
 * Tell Bing (and the other IndexNow search engines) that pages have changed.
 *   node scripts/indexnow.mjs /blog/some-post /services/health-checks
 * The key is public by design: it is the 32 character .txt file in public/, which must be
 * live on the site before this is run.
 */
import { readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'appdraft.com';
const pub = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
const key = readdirSync(pub).map(f => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
const paths = process.argv.slice(2);
if (!key || !paths.length || paths.some(p => !p.startsWith('/'))) {
  console.error('Usage: node scripts/indexnow.mjs /path [/path ...] (needs the key file in public/)');
  process.exit(1);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: paths.map(p => `https://${HOST}${p}`) }),
});
console.log(`IndexNow: ${res.status} ${await res.text()}`);
if (!res.ok) process.exit(1);
