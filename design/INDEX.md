# Design skills: where and how to install

Source: repo `FlipThatPancake/MySkills`, branch `main`.
Find the entry the user named, install only that one, and place it with add-skill, or into the project's own skill folder if it has no add-skill.

## Routers
A router is one skill that holds a group of entries as references, so a project loads one description for the whole group.
Install one when the project needs several of its entries: copy `skills/<router>/` whole.
- `web-design-taste`: how a site looks (build, critique, polish)
- `web-components`: ready-made components and widgets
- `web-build`: custom motion and effects
- `design-workflows`: whole processes with outside tools

## One entry on its own

### Ours: copy `design/skills/<name>/` whole
- `displacement-map-transition`: watery WebGL swap between two images
- `21st-components`: React sections, cards and themes from 21st.dev
- `aceternity`: animated React pieces (spotlight, 3D card, beams)
- `react-bits`: animated React text, cursor, hover and background effects
- `ui-sdk-setup`: accessible hard widgets (combobox, date picker, menus)
- `transitions-dev`: ready-made CSS transitions (dropdown, modal, toast, tabs, toggle)

### Third party, stored here: copy the folder whole
Read `skills/web-build/references/gsap-skills.md` or `motion.md` first for limits.
Source repos and commits: `skills/web-build/third-party.json`.
- `skills/web-build/vendor/gsap-skills/<name>/`: gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-utils, gsap-react, gsap-frameworks, gsap-performance
- `skills/web-build/vendor/transitions-polish/`: tune existing animation timing, easing and stagger to one scale (read `references/transitions-polish.md` first)
- `skills/web-build/vendor/motion/<name>/`: animate, css-spring, performance-audit, transition-preview, add-component, upgrade, docs

### Third party, on demand: open the reference, which holds the install command and setup
- `awwwards` (and its companion `anatomy`): `skills/web-design-taste/references/awwwards.md`
- `jury`: `skills/web-design-taste/references/jury.md`
- `design-taste-frontend`: `skills/web-design-taste/references/design-taste-frontend.md`
- `impeccable`: `skills/web-design-taste/references/impeccable.md`
- `oil-motion`: `skills/design-workflows/references/oil-motion.md` (the user installs it)
