# Asset decomposition and specification

Break complex assets into components that can be constructed and evaluated independently.

## Shared specification

Where useful, establish a shared specification, such as `parts.json`, containing:

- Component names and dimensions.
- Positions and orientations.
- Materials.
- Spatial envelopes.
- Attachment points and dependencies.

## Construction

For parallel construction, assign components to separate agents working from the shared specification. Keep their build scripts or assets independently editable.
