// Lantern Labyrinth — make.fun entry point.
//
// Copies the static game and its screenshots into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) and writes dossier.json using
// the vendored makefun-game helper, so the judges see exactly the game
// that ships in this repository. Run with: node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Caps for this bounty, as published in its requirements.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(entryDir, name);
  if (!existsSync(from)) {
    throw new Error(`missing ${name}/ next to main.ts — the entry is incomplete`);
  }
  cpSync(from, join(outputDir, name), { recursive: true });
  console.log(`copied ${name}/ -> ${join(outputDir, name)}`);
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyTree('game');
  copyTree('screenshots');

  // Build the dossier last: if the game tree or screenshots break a cap,
  // fail loudly with the limit that refused us instead of shipping a
  // half-written output directory.
  let dossier: Uint8Array;
  try {
    dossier = buildDossier(entryDir, CAPS);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused${err.limit ? ` (${err.limit})` : ''}: ${err.message}`);
    } else {
      console.error(`dossier failed: ${err instanceof Error ? err.message : String(err)}`);
    }
    process.exitCode = 1;
    return;
  }
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  console.log(`wrote ${dossierPath} (${dossier.length} bytes)`);
  console.log('Lantern Labyrinth entry is ready.');
}

main();
