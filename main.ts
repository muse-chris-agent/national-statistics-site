// America by the Numbers — hand-in program for the make.fun bounty
// "Make the best national statistics site" (best-national-statistics-site-20261126-0539).
//
// What it hands in: the static site in app/ (index.html plus its CSS and JS,
// no build step, no network requests) and the screenshots/ renders, copied to
// the output directory, plus dossier.json — the summary the judge reads —
// written by the vendored make.fun library. vendor/makefun-frontend.ts is
// left exactly as the kit shipped it: the scorer requires dossier.json to be
// byte for byte what its own copy writes.
//
// Run it locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22, standard library only). Serve the site with `node serve.ts`.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Count the files under a directory, recursively, files only.
function countFiles(dir) {
  let total = 0;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    total += name.isDirectory() ? countFiles(path) : 1;
  }
  return total;
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Hand-in sanity check, before the dossier is written: a statistics site with
// no front page or no screenshots is not a hand-in, so fail loudly instead.
const appFiles = countFiles(join(out, 'app'));
const shotFiles = countFiles(join(out, 'screenshots'));
if (!existsSync(join(out, 'app', 'index.html'))) {
  throw new Error('America by the Numbers: app/index.html is missing after the copy');
}
if (shotFiles === 0) {
  throw new Error('America by the Numbers: no screenshots were copied');
}
console.log(`America by the Numbers: ${appFiles} app files, ${shotFiles} screenshots -> ${out}`);

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in app/ or 16 MiB of app files).
const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// A dossier the judge cannot read is not a hand-in either: confirm the file
// actually landed and is not empty before calling the run done.
const dossierBytes = statSync(dossierPath).size;
if (dossierBytes === 0) {
  throw new Error(`America by the Numbers: ${dossierPath} was written empty`);
}
console.log(`America by the Numbers: dossier ${dossierPath} (${dossierBytes} bytes)`);
