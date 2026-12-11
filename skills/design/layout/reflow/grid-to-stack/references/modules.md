# Module usage

The JavaScript modules use standard ES modules and share no renderer or animation library. They can be imported in modern browsers or Node.js. The overlay module needs browser DOM APIs to create a trace. The HTML examples embed their code and media and open directly as local files.

## Paths and position

`createTrack(samples)` takes strictly increasing rows in the form `[milliseconds, channel, ...]`. `sampleTrack(track, time)` returns a row with interpolated channels. Pass `{smoothChannels: false}` to use linear interpolation for sparse measurements.

For a calibrated disc path, use `[milliseconds, lateralProgress, verticalDisplacement]` with normalized lateral progress from 0 to 1 and signed vertical displacement measured in screen widths. `retargetDisc(track, time, source, landing, screenWidth)` maps that path to the supplied pixel coordinates. The source and landing are objects with `x` and `y` fields. Include first and last samples at the desired endpoints. Use the measured bend when it matters, such as an upper disc that briefly dips toward its neighbors while the lower discs move toward their slots.

For footage, store the source clock separately from simulation time. The Honeycomb cue occurs at 5,375 ms in the recording. Its `reference-centers.json` stores source-frame times, camera bounds, and observed centers by disc. A null sample indicates that the recording hides the center. Frame bounds are given in the 760 px extraction coordinates. The center samples use the normalized screen coordinates documented in the fixture.

## Parting

Call `simulateParting({edgeDistances, diameter, duration})` to simulate a row moving outward from a trail. Tile zero is the nearest to the trail. Distances and diameter are in column pitches and time is in milliseconds. The dimensionless displacement from `sampleParting(result, index, time)` is positive outward. Apply the direction and multiply by the tile pitch to draw it.

The default push reaches tile zero first. The next tile yields when its gap closes enough to transmit pressure, and the contact solver keeps the discs separate. Pass `edgePull: {start, strength}` to add the outside-in pull. The pull can lead on the edge even as the inner pairs remain squeezed. Use `push: null` to isolate the edge effect. The example preset shows separate left and right calibrations and staggered row offsets.

## Formation and shape

`createFollowerPull({count, lead, duration})` builds a chain from a zero-based lead index. Its `sample(index, time)` returns normalized `travel`, `grow`, and `turn`. Change `channels` to control only the responses you need. Each channel takes a spring `rate` in inverse milliseconds and a `delay` in milliseconds or a function of distance from the lead.

Use travel for a simple pull to a landing slot. Use the measured paths for center positions that have distinct trajectories, while applying growth and turn to the measured pose. In the example, lateral motion and vertical bend come from the tracks, while diameter and pitch respond separately. The face is drawn as an ellipse with major radius `r` and minor radius `r * cos(pitch)`.

## Inspection

Create an SVG overlay over each view and give it the same coordinate system as the displayed content. `createDiscTrace(overlay, samples, {color, inferred})` expects points with `x` and `y`. It returns a marker controller with `move(point)` and an SVG `group` for isolating a disc. An inferred segment contains its estimated start, any intermediate points, and the first observed point. Call `move(point, {estimated: true})` while the current point is inferred.

`sampleCenter(samples, sourceTime)` accepts points with `ms`, `x`, and `y`. If the points are still in source-video coordinates, use `projectVideoPoint(point, transform)` with the same `scale`, `left`, and `top` as the displayed frame. Keep trace positions and presented frames on the same clock. If a disc is fully hidden in the reference, the prototype can still show its trace with the reference marked obscured.

Enable **Show disc paths** in the bundled comparison. **Trace** isolates one disc and shows the prototype's changing face outline. The reference stays visible under a small center marker so its actual shape is available to inspect.
