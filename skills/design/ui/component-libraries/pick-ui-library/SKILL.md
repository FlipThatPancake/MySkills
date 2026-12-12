---
name: pick-ui-library
description: Pick the library for a frontend task from a curated list — primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, state, styling.
disable-model-invocation: true
---

# Picking The Right Library

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to pick the right library for your task, my picks come from Emil Kowalski's curated list.

Do not provide any other information until the user asks a question.

## How to use this

1. Check the project's `package.json` to see which UI libraries are installed.
2. Check the [MySkills catalog](https://github.com/FlipThatPancake/MySkills/blob/main/SKILL-CATALOG.md) for relevant component-library skills and read their `SKILL.md` files.
3. Use what you found and the table below to recommend a library for the request.

## The list

### UI components & primitives

| Task | Library |
| --- | --- |
| Unstyled, accessible UI components (dialogs, popovers, menus, selects…) | [base-ui](https://base-ui.com) |
| Styled Base UI controls for React applications | [coss ui](https://coss.com/ui) |
| Composable app controls such as data grids, file uploads and color pickers | [Dice UI](https://diceui.com/) |
| AI chat and agent interface components | [Kokonut UI](https://kokonutui.com/) |
| Marketing sections and pages | [Tailark](https://tailark.com/) |
| Search across components from multiple libraries | [Craftwork](https://craftwork.design/components) |
| Command menus (⌘K palettes) | [cmdk](https://cmdk.paco.me) |
| Toasts / notifications | [Sonner](https://sonner.emilkowal.ski) |
| Drawers / bottom sheets | [Base UI Drawer](https://base-ui.com/react/components/drawer) |
| One-time password / verification code inputs | [input-otp](https://input-otp.rodz.dev) |
| Customizable GUIs / control panels | [Leva](https://github.com/pmndrs/leva) |

### Motion & visuals

| Task | Library |
| --- | --- |
| General-purpose animation (springs, layout animations, enter/exit) | [motion](https://motion.dev) (Framer Motion) |
| Animated product cards, forms, charts and menus | [Motion Brew](https://motion-brew.com/) |
| Animated components and marketing blocks | [Velora UI](https://velora.colorlib.com/) |
| Animated text, dialogs and small interaction primitives | [Motion Primitives](https://motion-primitives.com/) |
| Unusual animated interactions, including dynamic islands | [Skiper UI](https://skiper-ui.com/) |
| Animating numbers (counters, prices, stats) | [NumberFlow](https://number-flow.barvian.me) |
| Animated text components | [torph](https://torph.lochie.me/) |
| Cursor-reactive typography, physics effects, image trails and animated marquees | [Fancy Components](https://www.fancycomponents.dev/) |
| Animated interactions copied as agent prompts (text effects, save/delete, sliders, docks) | [Design Bookmark Motion](https://designbookmark.com/motion) |
| 3D globes | [Cobe](https://cobe.vercel.app) |
| Dynamic OG images (HTML/CSS → SVG) | [Satori](https://github.com/vercel/satori) |
| Syntax highlighting | [shiki](https://shiki.style) |

Reach for motion when you need springs, layout animations, exit animations, or gesture-driven values. A simple hover or fade doesn't need it — plain CSS transitions are the right tool there.

### Charts

| Task | Library |
| --- | --- |
| Real-time / streaming charts | [Liveline](https://github.com/benjitaylor/liveline) |
| General charts (static or interactive dashboards) | [recharts](https://recharts.org) |

The split: if data points arrive live and the chart scrolls with time, use Liveline. Everything else is recharts.

### Interaction & performance

| Task | Library |
| --- | --- |
| Drag and drop | [dnd kit](https://dndkit.com) |
| Virtualization (long lists, large tables) | [Virtuoso](https://virtuoso.dev) |

### State & styling

| Task | Library |
| --- | --- |
| State management | [zustand](https://zustand.docs.pmnd.rs) |
| Constructing `className` strings conditionally | [clsx](https://github.com/lukeed/clsx) |
| Type-safe, variant-driven styling for Tailwind | [cva](https://cva.style) |
| Theme switching / dark mode (no flash on load) | [next-themes](https://github.com/pacocoursey/next-themes) |

The styling split: clsx for ad-hoc conditional classes; cva when a component has real variants (size, intent, state) that deserve a typed API. They compose — cva uses clsx-style inputs internally.

## Common mismatches to catch

- **Toasts built by hand or with a modal library** → Sonner exists for exactly this.
- **A `<div>`-based dropdown/dialog with manual focus handling** → base-ui, which handles accessibility, focus trapping, and dismissal.
- **Animating a number by re-rendering text** → NumberFlow handles digit transitions properly.
- **Rendering a 1,000+ row list directly** → Virtuoso before reaching for pagination hacks.
- **A `useState`-per-component web of props for shared state** → zustand.
- **Template-literal className ternaries three conditions deep** → clsx (or cva if it's variant-shaped).
