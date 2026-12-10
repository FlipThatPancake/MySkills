---
name: staggered-list-reveal
description: "Use when a vertical list should enter with a top-to-bottom stagger."
---

# Staggered list reveal

Lay out the incoming rows at their final size. Start their entrances in visual order, with each row starting before the previous one settles. Start the effect when the list opens or is replaced. Keep the entrance tied to that event so hover and selection changes leave its progress alone.

In Anatomy, each row starts transparent, 4 px low, and blurred by 3 px. The first row starts after 40 ms, subsequent rows start 32 ms apart, and each eases into place over 500 ms. Treat these as reference values. For frequent interactions, shorten the entrance and cap the start delays so the tail of a long list comes in together. [Anatomy reference](https://skills.wheresryan.sh/anatomy#closeups)

Keep the base state visible. If using CSS keyframes, use backwards fill so delayed rows begin at the hidden keyframe. Keep rows interactive during the entrance and show a focused row immediately. If the list changes mid-reveal, cancel the outgoing animation. With reduced motion, show all rows immediately in their final positions.

Switch lists twice quickly and check that the latest list settles fully visible. Change selection within that list and confirm the reveal stays settled.
