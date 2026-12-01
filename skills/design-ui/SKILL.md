---
name: design-ui
description: "Use when adding or animating a piece of a web page or app (a component, section, background or effect; hover, scroll, drag or a transition), to suggest a ready-made source or animation skill and the part to use: 21st.dev, React Bits, UI SDK, GSAP skills or Motion (framer-motion)."
---

# Design UI

## Use
- User names an entry, component or part (naming counts as the yes): if missing, install it with design-install, then read its `SKILL.md` and follow it. A request only to install ends after the install.
- User asks for suggestions: offer 1–3 entries, each with the component or part to use and one line on why. Install on the user's yes, with design-install.
- While working, offer where an entry changes the result: a page section, a hard widget, an animated or WebGL effect, a scroll sequence, a drag or gesture, a transition. For one small element, add a single line naming the fitting component or part and carry on.
- An entry the user declined stays out for the rest of the task.
- 21st.dev, React Bits and UI SDK supply finished pieces; GSAP and Motion build custom motion and interactions. GSAP fits timelines, scroll pinning and scrub, drag, SVG and text in any framework; Motion fits React or Vue component state, layout and exit animations. Use the one the project already has.

## Entries

**21st-components** — 12,000+ React and Tailwind components from 21st.dev, through its MCP: page sections (hero, pricing, navbar, footer, forms), cards, buttons, themes, shaders, backgrounds, text animations, and animated libraries such as Aceternity UI and Magic UI. 2 free code retrievals a day.

**React Bits** · reactbits.dev — 215+ animated React components, not a skill: text animations, cursor and hover effects, cards, galleries, micro-interactions (buttons, toggles, loaders), backgrounds. Names and descriptions: `https://reactbits.dev/llms.txt`. Add one: `npx shadcn@latest add @react-bits/<Name>-<JS|TS>-<CSS|TW>`; the shadcn MCP finds them too. Ports: vue-bits.dev, sveltebits.xyz, solid-bits.dev. Free style skill for developer-tool landing pages: pro.reactbits.dev/docs/agent-kit/skills/terminal-dark (Download).

**ui-sdk-setup** — accessible hard widgets with UI SDK: combobox, date picker, menus, command palette, tree, resizable panels, drag-to-reorder, long lists.

**gsap-skills** — official GSAP skills: `gsap-core` (tweens, easing, matchMedia, reduced motion), `gsap-timeline` (sequencing), `gsap-scrolltrigger` (scroll-linked, pin, scrub, parallax), `gsap-plugins` (Flip layout changes, Draggable and Inertia, Observer gestures, ScrollSmoother, SplitText, MorphSVG, DrawSVG, CustomEase), `gsap-utils`, `gsap-react` (useGSAP, cleanup), `gsap-frameworks` (Vue, Svelte), `gsap-performance` (jank, FPS). Every plugin is free in the `gsap` npm package.

**Motion** — official kit for Motion (`motion/react`, `motion-v`, formerly framer-motion): a `/motion` skill and the free MCP server `mcp.motion.dev`, which serves animate, docs search, CSS springs, add-component, upgrade.
