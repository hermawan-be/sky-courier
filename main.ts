// Sky Courier — entrypoint for the make.fun program/v1 grader (Node 22, stdlib only).
//
// The game itself is the static site in game/ (one self-contained index.html,
// canvas + keyboard/mouse/touch, no libraries and no network). This program
// hands it in: it copies game/ and screenshots/ next to the output and writes
// dossier.json, the summary the judge reads, using the vendored make.fun
// library in vendor/makefun-game.ts (copied from the competition kit, unused
// code paths and all — the library must ship byte-identical).
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set and non-empty, else /output,
// else /tmp/sky-courier-output. The directory is created if missing and its
// contents are refreshed in place — the directory itself is never deleted,
// because in the grader it can be a mount point. No system fonts, no image
// libraries, no network: plain file copying only, so the run is identical
// everywhere and finishes in well under a second.
//
// Run locally:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally:  node serve.ts   then open http://localhost:8080

import {
  cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));

/** First output directory we can actually create and write to. */
function pickOutputDir(): string {
  const candidates = [
    process.env.MAKEFUN_OUTPUT_DIR,
    '/output',
    '/tmp/sky-courier-output',
  ].filter((d): d is string => typeof d === 'string' && d.length > 0);
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      // Prove writability without leaving anything behind.
      const probe = join(dir, '.sky-courier-probe');
      writeFileSync(probe, 'ok');
      rmSync(probe, { force: true });
      return dir;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('no writable output directory');
}

/** Empty a directory's contents without removing the directory itself. */
function clearContents(dir: string): void {
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

const out = pickOutputDir();
clearContents(out);

// The game and its screenshots ship exactly as they sit beside this file.
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps for this competition: at most 4 screenshots of at most
// 256 KiB each, a bounded game tree, and a bounded dossier text.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = existsSync(join(out, 'screenshots'))
    ? readdirSync(join(out, 'screenshots')).filter((f) => /\.(png|jpe?g)$/i.test(f))
    : [];
  console.log(
    `Sky Courier: dossier.json written to ${out} ` +
    `(${dossier.length} bytes, ${shots.length} screenshots: ${shots.sort().join(', ')})`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Sky Courier: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
