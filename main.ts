// main.ts — hands the game in. It copies the static game and its screenshots into the
// output directory and writes dossier.json with the kit's vendored library, so the judge
// reads the same summary the gate rebuilds from these files.
//
// Run it locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game with:   node serve.ts   (then open http://localhost:8080)
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const ROOT = fileURLToPath(new URL('./', import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps, from the bounty's gate: passing them here means the run refuses what
// the gate would refuse, instead of discovering it after the entry is sent.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyInto(name: string): void {
  const from = join(ROOT, name);
  if (!existsSync(from)) {
    if (name === 'screenshots') throw new Error('screenshots/ is missing: the entry needs 3 or 4 of them');
    throw new Error(`${name}/ is missing from ${ROOT}`);
  }
  cpSync(from, join(OUT, name), { recursive: true });
}

mkdirSync(OUT, { recursive: true });
copyInto('game');
copyInto('screenshots');

try {
  const dossier = buildDossier(OUT, CAPS);
  writeFileSync(join(OUT, 'dossier.json'), dossier);
  console.log(`dossier.json ${dossier.length} bytes; game and screenshots copied to ${OUT}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`the dossier was refused: ${err.message}`);
  console.error('fix the file it names, then run this again before submitting.');
  process.exitCode = 1;
}
