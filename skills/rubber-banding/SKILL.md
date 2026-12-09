---
name: rubber-banding
description: Use when implementing or fixing top-edge rubber-banding in a web reading column with an anchored desktop navigation rail.
---

# Rubber-banding

Pulling past the top moves the reading column down against increasing resistance. It springs back to zero when the pull ends, while the rail stays anchored. [Hairline Skills rail](https://hairline.lucasmarkes.com/skills#adopt-use)

## Choose native or custom

- If the document already bounces with the rail anchored, keep native document scrolling.
- If the rail moves with document overscroll, try a viewport-height reading pane with `overflow-y: auto` beside the rail. Leave `overscroll-behavior-y` at `auto` for default boundary behavior. Use `contain` if the pane should stop vertical scroll chaining and retain any local bounce. Native bounce depends on the browser and OS. [MDN overscroll behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior)
- If a supported desktop browser lacks the needed bounce, or the design requires a specific pull and return, enhance the reading pane. Leave narrow and coarse-pointer layouts on native scrolling.

## Scope custom motion to the pane

Open the [standalone example](assets/demo.html) at desktop width. It starts with native document scrolling and a fixed rail. Choose “Try the custom fallback” to compare the same pull in a scoped reading pane.

1. Set `overscroll-behavior-y: none` on the pane while the enhancement is active. This suppresses its native boundary effects at both vertical edges.
2. Observe upward wheel input with a passive listener when the pane is already at the top. A scroll listener alone misses outward input when `scrollTop` stays at zero. Read `deltaMode` before the deltas, and skip zoom, horizontal input, and nested scroll regions. The example uses `data-native-wheel` to mark nested regions. [MDN wheel event](https://developer.mozilla.org/en-US/docs/Web/API/Element/wheel_event)
3. Translate the inner wrapper with increasing resistance and a travel cap. Start a damped return after wheel input goes quiet. Resume a renewed pull from the current offset. Clear the translation when ordinary scrolling resumes or reduced motion is enabled.

## Verify the edge

On a target desktop trackpad, pull past the edge, then pull again while the column is returning. Check that the column continues from its current position, settles at zero, and leaves the rail still. Follow the top anchor and verify the pane reaches `scrollTop === 0` so the next pull works. Check Page Down with the pane focused and switch on reduced motion during a pull. Verify native scrolling on a narrow touch viewport.
