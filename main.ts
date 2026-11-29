// The Daily Globe — Saturday 28 November 2026.
// Copies the pre-rendered entry.png to the grader's output directory.
// The image is baked at build time with real photos of the day's events,
// so this program needs no network and writes identical bytes every run.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const botDir =
  import.meta.dirname ??
  process.env.MAKEFUN_BOT_DIR ??
  dirname(fileURLToPath(import.meta.url)) ??
  process.cwd();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Never remove the output directory itself: on the grader it is a writable
// mount inside a read-only filesystem, so only create it, then copy.
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, 'entry.png'), join(outDir, 'entry.png'));
