---
name: image-perception-maps
description: "Generate depth, surface-normal, segmentation, and animation masks from an image for rendering, compositing, or interaction."
---

# Image perception maps

Create maps suited to the intended effect, using promptable image models, specialist estimators, authored maps, or a combination.
Explore semantic and instance segmentation, surface-orientation masks, motion masks, and multi-pass shader sheets.
For ambiguous geometry, specify the intended surface: for example, glass or the scene behind it, a mirror or its reflection, or a painted scene or its canvas.

Register map features to the source image; matching dimensions alone do not guarantee alignment.
Decode each map according to its encoding and convert normal space and axis conventions to match the renderer.
Treat estimated metric depth as approximate and inspect silhouettes for depth spills, mislabeled colors, or retained image texture.
When a model encodes data as RGB, use a lossless format and the matching decoder; separate and inspect packed passes before use.

Nano Banana 3 is one option for promptable maps; see Google's [visual-perception cookbook](https://colab.research.google.com/github/google-gemini/cookbook/blob/main/quickstarts/Promptable_visual_perception.ipynb) for prompt templates and decoders.
