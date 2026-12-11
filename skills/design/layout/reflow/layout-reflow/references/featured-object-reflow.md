# Featured Object Reflow

Give the featured item a real footprint, even if its visible layer animates separately. In a stacked layout, reserve space beside the footprint on every row it intersects. Keep a stable alignment axis so unaffected rows stay in place.

For a discrete change, measure the current visual rectangles, apply the next layout, and measure again. Animate the position difference back to zero using transforms (FLIP). Read the current visual rectangles even during a transition so an interruption can start without a jump. For a feature that must clear the neighbors throughout its path, derive each row's reserved space from the interpolated feature bounds on every frame.

Start with a 350–550 ms ease-out. Keep live text at its natural scale and use real wrap widths or a stacked layout when the feature leaves too little room. Check a move across several rows and a rapid reversal. The new footprint should win, and only intersecting or otherwise layout-dependent neighbors should move.

For reduced motion, apply the selected layout immediately.

[Open the demo](../featured-object-reflow-demo.html).

[Read the sample JavaScript](../examples/featured-object-reflow.js) for the implementation used by the demo.
