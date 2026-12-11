---
name: grid-to-stack
description: Create or refine fluid UI transitions that transform a grid of tiles, cards, or discs into a layered stack.
---

# Grid to stack

Make the stack form visibly from the grid in one continuous gesture.
Each piece stays recognizable from its grid position to its landing slot.

## Motion

**Make room.** If some tiles stay behind, their response can overlap the stack’s formation. In a crowded grid, nearby gaps close first and distant tiles yield as the pressure reaches them. If the field then pulls outward, edge tiles can move first and draw the inner ones after them.

**Form the stack.** What initiates the pull—a tapped tile, the center, or the whole grid? When one piece leads, give its neighbors a head start over more distant pieces so the pull travels through the group.

**Settle into layers.** Give each piece momentum toward its own slot and let it slow as it arrives. Travel and shape can respond at different rates: cards can fan as they overlap, and discs can tilt while they’re still growing.

## Optional resources

[Parting](scripts/parting.mjs) · [Follower motion](scripts/formation.mjs) · [Paths](scripts/tracks.mjs) · [Overlays](scripts/path-overlay.mjs) · [Module guide](references/modules.md)

Honeycomb example · [Prototype](assets/honeycomb/prototype-stack.html) · [Comparison](assets/honeycomb/motion-comparison.html) · [Preset](assets/honeycomb/preset.mjs) · [Measurements](assets/honeycomb/reference-centers.json)
