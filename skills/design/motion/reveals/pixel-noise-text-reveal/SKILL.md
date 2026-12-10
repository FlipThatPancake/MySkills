---
name: pixel-noise-text-reveal
description: "Create a pixelated text entrance that resolves into sharp type. Use for a rising pixel reveal on a headline or a reveal that follows multiline reading order."
---

# Pixel noise text reveal

1. Rasterize the laid-out type to a full-resolution glyph mask. Sample glyph coverage on a fixed square grid. Allow sparse spill near the strokes and keep word spaces mostly open. Keep the full-resolution mask for the final reveal.
2. Give each cell an activation time from a directional sweep plus bounded, seeded cluster delays. For a single headline, sweep upward from the baseline so the bottoms resolve first. Use blocks around 30% of cap height and fragments at half that size as starting points. For a multiline reveal, use finer blocks and stagger the sweep in reading order. Rebuild the mask and timing when the text wraps differently.
3. During the upward sweep, let fixed colored squares give way to parts of the strokes sampled from the finer grid. Move fragments in whole fine-grid steps and reduce the displacement as they resolve. Fade in the original strokes at their true positions so they recover their spacing and edges.
4. Show the original text when settled and for reduced motion. Compare a frame near the baseline, a mid-sweep frame, and the resting frame. Check that the noise forms around the strokes, the bottoms resolve first, and the final text has no residual pixels.

[Open the demo](demo.html) to compare single-line and multiline reveals. [Watch the reference](references/purple-reveal-comparison.mp4) to compare the original upward sweep on the left with the approved render on the right.

[Read the sample JavaScript](examples/pixel-noise-text-reveal.js) for the implementation used by the demo.
