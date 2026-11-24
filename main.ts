// News-image entry: "Sum up 24 November's world news in one image".
// The entry image is entry.png beside this file (1024x1024 PNG, under 1 MiB).
// This program copies it to /output/entry.png, deterministically: the same
// bytes every run, with no network and no randomness.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

// The judge sees exactly the bytes copied: the infographic built for 24 Nov 2026.
