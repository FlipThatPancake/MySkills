---
name: refractive-text-reveal
description: "Reveal a headline through a moving band that bends, stretches, and softens letter strokes. Use for glass-like, lens, or optical text reveals that settle into sharp text."
---

# Refractive text reveal

Use one glyph mask and move a band of distortion through it. Keep the revealed text sharp behind the band and hide the text ahead.

1. Render the text to a padded mask using the layout and wrapping of the semantic text. Rebuild for font, text, and size changes. Reserve room for stretched strokes around the glyphs and descenders.
2. Project each output pixel onto the reveal direction and find the signed distance to the moving edge. Sample the mask normally behind the band. Inside it, shift the sample along the direction of travel and bend it perpendicular to that direction. Taper the offsets to zero at the clear edge.
3. Soften the most displaced strokes with nearby samples along the warp axis. Start with a 0.8–1.3 s sweep, a band about 0.7–1.4 cap heights wide, and displacement of roughly half a cap height. Move the edge beyond both ends to clear residual distortion.
4. Show the semantic text for reduced motion, rendering failure, and the resting state. Inspect the mid-sweep boundary at full size, check that strokes outside it stay sharp, and replay in another direction to catch clipped strokes.

[Open the demo](demo.html) to inspect the moving boundary and the settled headline.

[Read the sample JavaScript](examples/refractive-text-reveal.js) for the WebGL shader and reveal timeline.
