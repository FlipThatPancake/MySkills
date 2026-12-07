---
name: oil-motion
description: "Use when scroll, drag or pointer should drive an animation in which the subject itself changes, or when the user names Oil Motion."
source: oil-oil/oil-motion
---

# oil-motion

Scroll, drag, pointer or touch controlled animation where the subject itself changes: a product coming apart, a character turning to follow the cursor, a camera flying through scenes. AI makes key frames and video, which are trimmed into assets wired to the input. Interface transitions, hover and layout motion are built in code instead.

The user installs it. Give them `npx skills add oil-oil/oil-motion` (one skill, so no `--skill`) and carry on once they confirm.

Setup, done by the user:
- Python 3.10+ and ffmpeg; `pip install -r scripts/requirements.txt` from the skill's folder. Generating also needs Node 22.18+.
- A ZenMux key: created at zenmux.ai with a credit limit ($5–10 to start) and typed into the skill's own setup page (`profile.ts setup default`). The key goes to the OS credential store, verified on macOS only.
- Every generation is billed, so the skill makes a short pilot first. Generation runs on the user's Mac; elsewhere the skill processes existing video or frames.
