# CGBookcase

Use for CC0 PBR surfaces when ambientCG has no match: 580+ textures at cgbookcase.com/textures, many at 4K to 8K, including bark, manhole covers, leaves with back sides, cutout objects and surface imperfections (smudges, water droplets). No account, key or API; credit not needed.

- Browse and filter on the site (category, minimum resolution, type). A texture page is `cgbookcase.com/textures/<name-nn>`, and its Download button links one zip at the chosen resolution.
- Maps are Base Color, Height, Normal, Roughness, plus Metallic, Ambient Occlusion or Opacity only where they apply.
- Every normal map is DirectX. In Blender, put an RGB Curves node that inverts the G channel between the image and the Normal Map node, or the relief looks inverted.
- Leaf textures with a `_back` set need a Geometry Backfacing mix to be double-sided.
