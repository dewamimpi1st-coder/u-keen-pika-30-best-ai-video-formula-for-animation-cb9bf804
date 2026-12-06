// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// make.fun bounty u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
// Writes the formula text to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Node 22 stdlib only, no network, deterministic: every run writes the same file.

import { chmodSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula: 991 characters, inside the grader gate of 1-1000 UTF-8 chars.
// Covers, in the judge's order: full formula (template, workflow, tool chain,
// settings, per-scene prompts), character lock (sheet + fixed seed + reference
// image every scene), sound lock (one voice per character, SFX, music plan),
// quality lock (resolution, one style, motion settings), applied scene by
// scene to the bounty's example story, Milo the Orange Cat and the Rain Lantern.
const FORMULA = `LOCKED ANIMATION FORMULA - Milo
SHEET (verbatim in every prompt): "Milo, small orange tabby, big green eyes, blue knitted scarf." Seed 42. Ref milo_ref.png as first frame + IPAdapter FaceID 0.8, every scene.
TEMPLATE: "[SHEET] - [ACTION] in [SETTING], [LIGHT], Pixar-style 3D, 9:16, 24fps, seed 42."
WORKFLOW: 1 Lock sheet/ref/seed. 2 Write 3 scene prompts. 3 Gen scene 1, check face+scarf. 4 Last frame -> next first frame. 5 Drift? Re-run, ref weight up. 6 Upscale 1080p, colour-match. QC vs sheet before the next scene.
TOOLS: ComfyUI (AnimateDiff v3, IPAdapter) or Kling/Hailuo; ElevenLabs voice "Milo-warm"; DaVinci Resolve.
SOUND: One voice per character (Milo = warm meow, same voice ID). Rain loop -18dB. Piano, one 60bpm track, -12dB under dialogue.
QUALITY: 9:16, 720p, 24fps, Pixar 3D only, soft warm light, motion 0.4, CFG 7, 25 steps.
SCENES: 1 Milo walks in rain, lantern unlit. 2 Lantern glows gold, rain turns to sparkles. 3 Milo shares light with friends under one umbrella.`;

const OUTPUT_FILE = "entry.txt";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, OUTPUT_FILE);

  // The gate requires 1-1000 UTF-8 characters, not only whitespace.
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 1000 || FORMULA.trim().length === 0) {
    throw new Error(`formula must be 1-1000 chars, got ${chars}`);
  }

  const text = FORMULA + "\n";

  // A stale read-only entry.txt from an earlier run must not block the write:
  // unlink it first, then write fresh. The output directory itself is never
  // removed, renamed, recreated or chmodded (the grader owns the mount point).
  try {
    statSync(outPath);
    rmSync(outPath, { force: true });
  } catch {
    // No previous file: nothing to remove.
  }

  writeFileSync(outPath, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);

  // Read back and refuse to exit 0 unless the file holds exactly the formula.
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("entry.txt read-back mismatch");
  }
  const mode = statSync(outPath).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
  }
}

main();
