---
name: reflow-cluster
description: Build expandable clusters of round items whose neighbors make room for focus and settle on dismissal. Use when live silhouette clearance, mass-sensitive collisions, exact restoration, or a varied resting arrangement matters.
---

# Reflow-cluster

Give each item a stable ID and a circular footprint in stage coordinates. Track its committed rest pose separately from its displayed pose and velocity.

## Preserve clearance while focus changes

Save the rest pose when opening. Compute a separating axis for each pair from its rest positions. While an item grows, project each pair onto its axis and reserve both current silhouette radii plus the clearance gap. This keeps items on their original sides through reversals and prevents a final correction caused by items trading places.

If the expanded footprint cannot fit at the center, allow it to move off-center or reduce its radius. If the design calls for a true position swap, route the bodies around each other with clearance throughout the path.

## Choose the close behavior

- **Exact return.** Use the saved rest coordinates as the spring targets. Finish at those same coordinates once the live pose is within settling tolerance.
- **Varied return.** Sample bounded target offsets once per dismissal. Model relative mass from resting area for equally dense bodies. Share contact corrections by inverse mass and use low restitution. Commit the pose that settles after contact. Keep the last explicit rearrangement as the drift anchor across repeated closes.

Retarget from the currently displayed pose and velocity if the user interrupts. When reduced motion is active, apply the selected resolved layout without running the spring. Preserve the next focus target and keep backdrop dismissal separate from clicks on controls.

Verify the minimum silhouette gap frame by frame, including any stretch. Compare the terminal pose against the saved coordinates in exact mode. Test reversal during expansion and during close, then check the last moving frame against the settled frame.

## Resources

- [Implementation reference](references/implementation.md) for state, parameters, and the module API.
- [Geometry and contacts](references/code/geometry.mjs) for separating axes, silhouette bounds, and collision impulses.
- [Layout and targets](references/code/layout.mjs) for packing, focus placement, and variation.
- [Spring motion](references/code/motion.mjs) for substeps, velocity handoff, and settling.
- [Rearrange](references/code/rearrange.mjs) for a coordinated turn and repack.
- [Standalone example](assets/reflowing-cluster-example.html) to try both close modes in a browser. The visual styling and Talkback are part of the example.
