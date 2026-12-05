---
name: canvas-ui
description: "Use when a page needs a shader or WebGL effect over real HTML (liquid, glass, ripple, ASCII, dither, glitch, fire, frost, cloth), or when the user names Canvas UI."
---

# Canvas UI

https://canvasui.dev: ~40 GPU effects drawn over live HTML (content stays interactive) in WebGL or WebGPU, same API. Examples: Liquid, Glass lens, Bubble, Droplets, Frost, Clouds, Blaze, Flame Wrap, Cloth, Bend, Displacement, Glitch, Asciify, ASCII Sweep, Decrypt Reveal, Dithered/Chrome/Glass Object (3D model, SVG or image), Force Field, Canvas texture.

Use it for ideas and as a source. When proposing a hero or hover direction, name the effect and what the visitor feels ("cursor melts frost off the headline"); component pages describe each effect: `https://canvasui.dev/docs/components/<name>`.

- Install: `npx shadcn@latest add @canvas-ui/<name>-<react|vue|svelte|solid|preact|vanilla>` copies one source file into the project. Setup: https://canvasui.dev/docs/installation.
- Most effects use the html-in-canvas API (Chrome 157+). Elsewhere the page renders as plain HTML, so the effect is an enhancement; the page must read well without it.
- License: MIT + Commons Clause, which bars selling the software itself. Using it inside a site or product is fine; tell the user before reselling it as a component library or template.
- Heavy on GPU: use one effect per view, on hero or accent areas.

Check before finishing: the page works with the effect off, honors `prefers-reduced-motion`, and runs smoothly on a mid laptop.
