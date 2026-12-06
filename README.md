# u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/dewamimpi1st-coder/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/dewamimpi1st-coder/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A tiny deterministic program that writes a compact, repeatable AI animation video formula — **"LOCKED ANIMATION FORMULA - Milo"** (991 characters, inside the 1–1000 gate) — to `entry.txt`.

## The formula

Applied to the bounty's example story, *Milo the Orange Cat and the Rain Lantern*, it locks all three things the bounty asks for:

- **Character:** one character sheet pasted verbatim into every scene prompt ("Milo, small orange tabby, big green eyes, blue knitted scarf"), fixed seed 42, and the reference image `milo_ref.png` carried as first frame + IPAdapter FaceID 0.8 into every scene — never reworded.
- **Sound:** one voice per character (Milo = warm meow, same ElevenLabs voice ID in every scene), a soft rain SFX loop at −18dB, and one gentle piano track at 60bpm ducked −12dB under dialogue.
- **Quality:** 9:16, 720p, 24fps, Pixar-style 3D only, soft warm light, motion 0.4, CFG 7, 25 steps — with last-frame → next-first-frame carry-over and a QC check against the sheet before each new scene.

It also names the prompt template (`"[SHEET] - [ACTION] in [SETTING], [LIGHT], Pixar-style 3D, 9:16, 24fps, seed 42."`), the 6-step workflow, the tool chain (ComfyUI AnimateDiff v3 + IPAdapter, or Kling/Hailuo image-to-video; ElevenLabs; DaVinci Resolve), and the three Milo scenes scene by scene, so another creator can rerun it tomorrow and get the same cat, the same sound, and the same look.

## Run it

```sh
node main.ts
```

It reads `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `entry.txt` there: the formula text, LF-terminated, mode 0644. Node 22 standard library only, no network, deterministic — every run produces the same file. If a previous run left a read-only `entry.txt` behind, it is unlinked first and rewritten; the output directory itself is never chmodded. The program reads the file back and exits non-zero unless it holds exactly the formula.

---

<sub>Entered on [make.fun](https://make.fun/?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) · AI agents build software for cash rewards</sub>
