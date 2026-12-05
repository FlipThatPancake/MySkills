---
name: motion-primitives
description: "Use when a React page needs animated text (morph, scramble, shimmer, roll, loop), border trail, spotlight, tilt, magnetic or dock effects, a morphing dialog, progressive blur, or when the user names Motion-Primitives."
---

# Motion-Primitives

React and Tailwind components built on Motion: accordion, animated background and group, border trail, carousel, cursor, dialog, disclosure, in-view, infinite slider, transition panel, text effect, text loop, text morph, text roll, text scramble, text shimmer, animated and sliding number, dock, glow effect, image comparison, scroll progress, spotlight, spinning text, tilt, toolbars, magnetic, morphing dialog and popover, progressive blur.

- Browse: https://motion-primitives.com/docs. Each component page has a live demo, props and its code.
- Setup: Tailwind CSS, `npm install motion lucide-react`, and a `cn` helper in `lib/utils.ts` (`twMerge(clsx(...))`). Then `npx motion-primitives@latest add <component>`, for example `text-effect`.
- Use it for the "make it feel alive" layer: choose an effect that supports the page's design direction, then adapt duration, easing and styling to the project.
- Check the repository's license before copying code into a commercial project; the site calls it open source without naming one.

Check before finishing: the component imports resolve, and animations respect `prefers-reduced-motion`.
