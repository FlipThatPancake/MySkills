# Integrate the cluster modules

The modules use browser-compatible JavaScript without DOM or package dependencies. Points are `{x, y, r}` in stage pixels. Motion can also return `emphasis` from 0 to 1 and `strainX` / `strainY` for the renderer. Timestamps are in milliseconds and velocity components are per second. Keep every array in stable ID order.

| Operation | Interface |
| --- | --- |
| Configure | Pass `{width, height, scale, masses, clearance}`. `circleMasses(radii)` calculates relative masses from unscaled rest radii using 40 px as the reference radius. Retune spring rates for a substantially different mass range. |
| Set a rest layout | Provide a valid pose or call `packRest(radii, config, random)` with the actual stage radii. A `null` result means the sample packing could not fit. Use `normalizeLayout` and `projectLayout` to carry a rest pose across resize. Keep the pixel snapshot for exact restoration at the same stage size. |
| Open | `focusLayout(rest, index, config)` returns `{points, axes}` or `null` when the available geometry cannot fit. Pass that result as `focus` to `createOpen` along with current `points`, `velocity`, `rest`, the selected `primary` index, `config`, and `now`. Call `advanceOpen(motion, now)` per frame. |
| Close | Call `createClose` with current `points` and `velocity`, `target`, the open motion's `axes`, `config`, and `now`. The target is the exact rest snapshot or `variedTargets(rest, origin, primary, config, random)` with `varied: true`. `advanceClose(motion, now)` returns `{points, velocity, done}`. A `blocked` flag means exact return exceeded the settle window. Check axis consistency and pose feasibility before choosing a new route. |
| Paint and commit | Render returned `points` and retain their `velocity` for retargeting. Call `snapshot(points)` when a varied close completes. Under reduced motion, use the exact snapshot or clone the varied target, project it with `resolveContacts(target, config, {axes})`, then commit. |
| Rearrange | End focus and sample `planRearrangement(rest, config, random)` once. Feed eased progress from 0 to 1 to `rearrangedPose(plan, progress, config)`. If focus interrupts the turn, use the current rest-sized pose as the saved layout and the last frame delta as incoming velocity. |

`resolveContacts` mutates positions and optionally velocities and pressure. It uses an enclosing radius when stretch is present. Pass a seeded random source to repeat comparisons. The example scales its 4.5 px clearance from a 316 px stage, opens over 735 ms, and integrates the close in steps of at most 6 ms. Its close commits after a quiet window. Treat these values as tuning references for a cluster of nine items.
