# Design skills: where and how to install

Source: repo `FlipThatPancake/MySkills`, branch `main`.
Find the entry the user named, install only that one, and place it with add-skill, or into the project's own skill folder if it has no add-skill.

## Routers
A router is one skill that holds a group of entries as references, so a project loads one description for the whole group.
Install one when the project needs several of its entries: copy `design/routers/<router>/` whole.
- `web-design-taste`: how a site looks (build, critique, polish)
- `web-components`: ready-made components and widgets
- `web-build`: custom motion and effects
- `design-assets`: made-to-order visuals (isometric figures, scroll-driven frames)

## One skill on its own
Copy `design/skills/<name>/` whole. Every entry of every router has a folder there.

### Ours
- `displacement-map-transition`: watery WebGL swap between two images
- `21st-components`: React sections, cards and themes from 21st.dev
- `aceternity`: animated React pieces (spotlight, 3D card, beams)
- `react-bits`: animated React text, cursor, hover and background effects
- `ui-sdk-setup`: accessible hard widgets (combobox, date picker, menus)

### Third party, stored here
The folder holds the skill itself. Sources and commits: `design/routers/web-build/third-party.json`. Limits are in each skill's SKILL.md.
- `transitions-polish`: tune existing animation timing, easing and stagger to one scale
- `gsap-skills`: GSAP in one skill; one reference each for core, timeline, scrolltrigger, plugins, utils, react, frameworks, performance
- `motion`: Motion (framer-motion) in one skill; one reference each for animate, css-spring, performance-audit, transition-preview, add-component, upgrade, docs

### Third party, on demand
The folder holds the install command and setup; the skill itself comes from its source.
- `transitions-dev`: ready-made CSS transitions (dropdown, modal, toast, tabs, toggle)
- `awwwards`: award-style showcase site
- `jury`: Awwwards-style critique with a ranked fix list
- `design-taste-frontend`: company, product, shop or SaaS site with real photos
- `impeccable`: commands to shape, review, steer or polish any target
- `oil-motion`: AI-made frames and video wired to scroll, drag or pointer (the user installs it)
- `anatomy`: interactive isometric figure of a machine or system
