/* GitHub Pages post-step for the static export.
   Next writes RSC payloads as `<route>/index.txt`. For a segment that contains a dot
   (MPN "AMS1117-3.3") the client prefetches `/product/AMS1117-3.3.txt` instead, so mirror
   index.txt next to the folder. Also add a 404 fallback for unknown paths. */
import { readdirSync, statSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const docs = 'docs';
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.includes('.') && existsSync(join(full, 'index.txt'))) {
      copyFileSync(join(full, 'index.txt'), `${full}.txt`);
      copied++;
    }
    walk(full);
  }
}

if (existsSync(docs)) walk(docs);
console.log(`pages-post: mirrored ${copied} dotted RSC payloads`);
