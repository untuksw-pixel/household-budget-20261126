// HearthLedger hand-in program (Node 22, standard library only).
//
// The site itself is the static folder app/ beside this file: plain files a
// browser opens at app/index.html, nothing loaded over the network. This
// program hands it in. It copies app/ into the output directory, restores
// the screenshots from their base64 text copies (the repository travels
// over a text-only channel, so each JPEG is stored as a .jpg.b64 text file
// and decoded back to the real image here), and writes dossier.json with
// the vendored make.fun library, byte for byte as the scorer rebuilds it.
// Leave vendor/makefun-frontend.ts untouched.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });

const shotsOut = join(out, 'screenshots');
mkdirSync(shotsOut, { recursive: true });
for (const name of readdirSync(join(here, 'screenshots')).sort()) {
  if (!name.endsWith('.jpg.b64')) continue;
  const text = readFileSync(join(here, 'screenshots', name), 'utf8').replace(/\s+/g, '');
  writeFileSync(join(shotsOut, name.slice(0, -'.b64'.length)), Buffer.from(text, 'base64'));
}

// The scorer's own caps, as the kit's starter passes them: the dossier text
// is capped, screenshots are at most 4 files of 256 KiB, and app/ is at most
// 993 entries and 16 MiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
