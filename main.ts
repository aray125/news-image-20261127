// news-image-20261127 entry (Node 22, standard library only).
//
// One scene sums up the day: handlers wrestle a giant Thanksgiving parade
// balloon down a blacked-out Manhattan avenue in the nor'easter, drones in
// the storm sky above distant fires. That picture lives beside this file as
// entry.png;
// the program's whole job is to place those exact bytes at /output/entry.png.
// It runs with no network and no dependencies, so the two grader runs always
// produce the same file.
//
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
