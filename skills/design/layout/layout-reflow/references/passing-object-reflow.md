# Passing Object Reflow

Measure the obstacle and the original text lines or item boxes in the same coordinate space. Keep the obstacle independent of the displaced content. Recomputing from already-shifted positions creates drift and can cause oscillation.

Compare each content band's vertical range with the obstacle bounds. Push the intersecting items just far enough to clear it, using one direction for a side column or opposing directions for paired columns. For a composition with visible space around the object, start with a gap roughly as wide as the object. Put the text lane partway outside that gap at rest, then use the displacement to open the rest of it. Tune the vertical falloff separately so wider horizontal clearance does not pull distant lines along. Separate the obstacle into its own lane when there is too little space to clear it. If the request calls for words to wrap around an edge obstacle, use changing line widths or CSS shape-outside instead of translating lines.

For a scroll-driven pass, derive offsets from current scroll position, batch layout reads, and update in one animation frame. Test both directions and a jump across the obstacle. Close content should shift, distant content should hold alignment, and each cleared item should return to its original position.

For reduced motion, show a still composition with enough clearance around the obstacle.

[Open the demo](../passing-object-reflow-demo.html).

[Read the sample JavaScript](../examples/passing-object-reflow.js) for the implementation used by the demo.
