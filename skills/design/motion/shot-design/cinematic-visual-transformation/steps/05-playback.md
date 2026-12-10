# Integrate and verify playback

Choose how the viewer starts or controls the shot. A button, viewport entry, or autoplay can run it by elapsed time. A slider or drag can set progress directly. Pair pointer-only input with a keyboard and touch-accessible control. For timed playback, decide what happens at the end and on replay.

For frame sequences, map elapsed time or controlled progress to the recorded frame order or timestamps. Clamp to the first and last frame.

For scroll scrubbing, use `scroll-scrubbed-visual-sequence` if installed. Otherwise read the [MySkills source](https://github.com/FlipThatPancake/MySkills/blob/560e9537294d5cfa2c43ad7330c6c64bd853ee5b/skills/design/motion/scroll-animation/scroll-scrubbed-visual-sequence/SKILL.md). If the source is unavailable, map the native scroll position across the section to a clamped progress value so reversing restores the matching state.

Reserve the stage size and show the poster until media can display. For frame playback, prioritize the current frame and nearby frames. Keep essential copy and controls accessible independently of the media, and show the chosen static state for reduced motion.

Test the actual trigger and end behavior at desktop and mobile sizes. For controlled progress, seek quickly in both directions and confirm the same position returns the same state. Check the crop, slow loading, keyboard access, and reduced-motion fallback.
