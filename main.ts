// Button & Broom entry: packages the static curling game in game/ for make.fun judging.
// Node 22, standard library only. Copies game/ and screenshots/ from beside this file to
// /output (MAKEFUN_OUTPUT_DIR stands in outside the grader) and writes /output/dossier.json
// with the vendored make.fun library.
//
// vendor/makefun-game.ts must come verbatim from the official bounty kit. It is deliberately
// NOT copied from any older entry. Until it is in place this program fails loudly instead of
// writing a dossier it cannot vouch for.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const vendorPath = join(here, 'vendor', 'makefun-game.ts');

if (!existsSync(vendorPath)) {
  console.error(
    'main.ts: vendor/makefun-game.ts is missing.\n' +
    'Take it verbatim from the official make.fun bounty kit for best-curling-game-20261228-2125\n' +
    'and place it at vendor/makefun-game.ts beside this file, then run again.\n' +
    'No dossier.json was written; nothing was packaged.',
  );
  process.exit(1);
}

// Dynamic import so the missing-vendor case above reports cleanly instead of a module error.
const { buildDossier, DossierError } = await import('./vendor/makefun-game.ts');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, each at most 256 KiB; game/ file count, total
// bytes and per-path bytes bounded the same way the kit's reference entry bounds them.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`main.ts: packaged game/ and screenshots/ to ${out} with dossier.json`);
} catch (err) {
  if (DossierError && err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: buildDossier refuses this entry: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
