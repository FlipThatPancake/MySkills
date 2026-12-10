---
name: contour-cutout
description: Use when a surface should curve inward around another object, creating a notch or negative-space cutout along an edge or corner.
---

# Contour cutout

A contour cutout makes a surface's boundary recede around another object, leaving a visible gap. The object can have any shape or purpose; it can sit at a corner or anywhere along an edge.

**Starter:** Read [example.html](example.html) for a self-contained SVG example with a circular object at a corner. Its path is fixed to its viewBox: adapt the geometry for the actual surface, object, and placement.

**Contour:** Shape the indentation around the object's silhouette with intentional clearance. Blend it into the surrounding edge smoothly when the design calls for a flowing contour.

**Geometry:** Keep the object, cutout, and gap aligned as their dimensions or positions change. Account for the surface's other corners and leave room for its content.

**Technique:** Use a path, mask, clipping shape, geometric subtraction, or another method suited to the medium. If the surface must resize independently of the object, use geometry that responds to both rather than stretching a fixed illustration.

**Background and edges:** Let the gap reveal the actual background. Carry any intended border and shadow around the indentation, and check the joins for seams.

**Interaction:** Preserve the object's role, accessible name, focus indicator, and hit area when it is interactive. A decorative object needs no control behavior.

**Web compatibility:** Check the chosen features against the project's browser targets and provide a coherent fallback if needed.

**Check:** Inspect the result at the intended sizes and positions. The object should remain clear of the surface, the contour should meet the edge cleanly, and any interaction should remain usable.
