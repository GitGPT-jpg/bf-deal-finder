// DealHound hand-in: move the static site and its screenshots into the
// grader's output directory, then write the dossier the judge reads.
//
// The site itself is plain static files under app/ — index.html, one
// stylesheet, ES modules and the deal data — and loads nothing over the
// network. This program only copies files and asks the vendored make.fun
// library to summarise them, so two runs write the same bytes both times.
//
// Run it outside the grader with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// (inside the grader, /output is the destination.)

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where the repository lives on disk, and where the entry goes.
const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, from the kit's reference/gate.json. Only
// text_max_bytes changes the dossier's bytes; the rest refuse an entry the
// scorer would refuse anyway (more than 4 screenshots, one over 256 KiB,
// more than 993 entries or 16 MiB under app/).
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

// Copy a directory tree of plain files, creating folders as needed.
function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let copied = 0;
  for (const name of readdirSync(from).sort()) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) {
      copied += copyTree(src, dst);
    } else {
      copyFileSync(src, dst);
      copied += 1;
    }
  }
  return copied;
}

// Drop anything a previous run left in the output directory, so a stale
// screenshot or dossier can never ride along with this entry.
function clearPreviousOutput(dir: string): void {
  for (const name of ['app', 'screenshots', 'dossier.json']) {
    const target = join(dir, name);
    if (existsSync(target)) rmSync(target, { recursive: true, force: true });
  }
}

// The gate wants 3 or 4 screenshots, each a whole PNG or JPEG under 256 KiB.
// Fail loudly here, with the file named, instead of letting buildDossier
// refuse the entry with a vaguer error.
function checkScreenshots(dir: string): void {
  const shots = readdirSync(dir)
    .filter((name) => !name.startsWith('.'))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(
      `screenshots/ must hold 3 or 4 images, found ${shots.length}`,
    );
  }
  for (const shot of shots) {
    const size = statSync(join(dir, shot)).size;
    if (size > 262144) {
      throw new Error(`screenshots/${shot} is ${size} bytes, over the 256 KiB cap`);
    }
  }
}

function checkSite(dir: string): void {
  if (!existsSync(join(dir, 'index.html'))) {
    throw new Error('app/index.html is missing, nothing to hand in');
  }
}

const appDir = join(repoDir, 'app');
const shotsDir = join(repoDir, 'screenshots');

checkSite(appDir);
checkScreenshots(shotsDir);

mkdirSync(outDir, { recursive: true });
clearPreviousOutput(outDir);

const appFiles = copyTree(appDir, join(outDir, 'app'));
const shotFiles = copyTree(shotsDir, join(outDir, 'screenshots'));

// The scorer requires dossier.json to be byte for byte what its own copy of
// the vendored library writes, so vendor/makefun-frontend.ts stays untouched.
const dossier = buildDossier(outDir, DOSSIER_CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(
  `handed in ${appFiles} site files and ${shotFiles} screenshots; ` +
    `dossier.json is ${dossier.length} bytes`,
);
