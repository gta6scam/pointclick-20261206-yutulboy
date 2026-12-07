// main.ts — hand-in entrypoint for "The Lighthouse Keeper's Last Night" (@yutulboy).
// Authored for this entry: copies game/ + screenshots/ beside this file into
// MAKEFUN_OUTPUT_DIR and writes dossier.json from ./vendor/makefun-game.ts.
// Node 22 stdlib only. Deterministic: two runs write byte-identical output.
// SAFETY: never rmSync/rmdir OUT_DIR itself — the grader mounts /output, so
// removing it is EBUSY / exit 1. Only its CONTENTS are cleared, then rebuilt.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function clearContents(dir: string): void {
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);
  const gameSrc = join(repoRoot, 'game');
  const shotsSrc = join(repoRoot, 'screenshots');
  if (!existsSync(gameSrc)) throw new Error(`game/ missing beside main.ts: ${gameSrc}`);
  if (!existsSync(shotsSrc)) throw new Error(`screenshots/ missing beside main.ts: ${shotsSrc}`);
  cpSync(gameSrc, join(outDir, 'game'), { recursive: true });
  cpSync(shotsSrc, join(outDir, 'screenshots'), { recursive: true });
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  if (dossier.length === 0) throw new Error('dossier.json came out empty');
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

main();
