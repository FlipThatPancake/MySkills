---
name: fancy-components
description: "Use when a React page needs cursor-reactive typography, physics effects, image trails, SVG filters or animated marquees, or when the user names Fancy Components."
---

# Fancy Components

[Fancy Components](https://www.fancycomponents.dev/) is an MIT-licensed collection of editable animated React components, mainly using TypeScript, Tailwind CSS and Motion. It is useful for playful visual effects: letter swaps and variable-font cursor interactions, gravity and cursor attractors, image trails, SVG filters, 3D carousels, stacking cards and marquees. Browse the [component index](https://www.fancycomponents.dev/llms.txt) and the selected component's docs for examples, props and dependencies.

Follow the [installation guide](https://www.fancycomponents.dev/docs/installation): add a component with the shadcn CLI after configuring the `@fancy` registry, or copy its source manually. The guide notes that additional dependencies added to `package.json` still need installation with the project's package manager.

Check component-specific constraints before choosing an effect: variable-font effects require a variable font; gravity uses Matter.js; the pixelate SVG filter does not support Safari and the gooey filter has limited Safari support. Keep essential content readable without cursor interaction and account for reduced motion.
