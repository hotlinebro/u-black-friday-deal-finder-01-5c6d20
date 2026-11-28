// DealSleuth entrypoint (Node 22, standard library only). The site lives in
// app/ next to this file — plain static files, no build step, nothing loaded
// over the network — and screenshots/ holds renders of that site in a
// browser. This program hands both in: it copies app/ and screenshots/ into
// the output directory and writes dossier.json there with the vendored
// make.fun library, so the scorer can check the files and the judge can
// read the site. Leave vendor/makefun-frontend.ts untouched: the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The scorer's own caps, from the kit's reference/gate.json: at most 4
// screenshots, each at most 256 KiB; app/ at most 993 files and directories
// and 16 MiB in all; the dossier text at most 160 KiB. Only text_max_bytes
// shapes the bytes — the others refuse an entry the scorer would refuse.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function countShots(dir) {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((name) => {
    const p = join(dir, name);
    return !name.startsWith('.') && statSync(p).isFile();
  }).length;
}

function handIn() {
  const appDir = join(here, 'app');
  const shotsDir = join(here, 'screenshots');
  if (!existsSync(join(appDir, 'index.html'))) {
    throw new Error('app/index.html is missing — nothing to hand in');
  }
  const shots = countShots(shotsDir);
  if (shots < 3 || shots > 4) {
    throw new Error(`expected 3 or 4 screenshots, found ${shots}`);
  }
  mkdirSync(outDir, { recursive: true });
  // Clear stale output first: a file removed from the repo must not linger
  // in a re-run's output and get handed in by mistake.
  rmSync(join(outDir, 'app'), { recursive: true, force: true });
  rmSync(join(outDir, 'screenshots'), { recursive: true, force: true });
  copyTree(appDir, join(outDir, 'app'));
  copyTree(shotsDir, join(outDir, 'screenshots'));
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, buildDossier(outDir, DOSSIER_OPTIONS));
  console.log(`handed in app/ + ${shots} screenshots to ${outDir} (dossier ${statSync(dossierPath).size} bytes)`);
}

handIn();
