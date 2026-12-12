# MySkills skill catalog

<!-- written by tools/myskills-index.mjs -->
Every skill except core and MySkills upkeep skills: name, how it arrives, full description.
Folder: copy it. Command: run it.

## skills

- **rubber-banding** · folder: `skills/rubber-banding`
  Use when implementing or fixing top-edge rubber-banding in a web reading column with an anchored desktop navigation rail.

## skills/design/audio

- **earshot** · command: `npx skills add Leonxlnx/earshot -a claude-code -a codex -y && pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`
  Use when the user needs sound effects, interface or game sounds, ambience or film foley made in code from a plain-words description, or wants an audio file described, or names earshot.
- **elevenlabs-tts** · folder: `skills/design/audio/elevenlabs-tts`
  Generate ElevenLabs text-to-speech audio from scripts or inline text using local voice profiles. Use when the user asks for ElevenLabs, text-to-speech, TTS, narration, voiceover, speech audio, or voice generation; load voice names, voice ids, emails, owners, and account-specific defaults only from local config outside the skill.

## skills/design/blender

- **blend-along** · folder: `skills/design/blender/blend-along`
  Use when the user asks to work in Blender to plan, build, revise, inspect, or troubleshoot a scene, object, or script.
- **blender-addon-development** · folder: `skills/design/blender/blender-addon-development`
  Use when writing, packaging, debugging, or testing a Blender add-on or extension (operators, panels, properties, draw handlers, blender_manifest.toml), including add-ons whose data or tools agents read through an MCP.
- **blender-addons** · folder: `skills/design/blender/blender-addons`
  Use when a Blender job could be done by one of the user's installed add-ons instead of a hand-written script: real-world light bulbs, studio lights, physical sky and sun, fog or god rays, oceans, liquid simulation, real-lens cameras, camera rigs and ready-made camera moves, animation layers, hard-surface booleans and sharpening, mirror-to-geometry, loop circles and relaxing, snapping to the ground, instanced arrays, ivy and vines, scattering objects over a surface, blending objects into the ground, damage and destruction (cracks, holes, rubble), untiling textures, packing UVs, wrapping a mesh onto a surface, dropping objects onto a surface. Also use when the user names an add-on, adds or removes one, asks to turn add-ons on or off, or a task needs an add-on that is off.
- **blender-assets** · folder: `skills/design/blender/blender-assets`
  Use when a Blender scene needs a ready-made model, material, HDRI, lighting setup or preset from an online library, a local library or an asset add-on, or a generated (image-to-3D) prop.
- **blender-impostor-cards** · folder: `skills/design/blender/blender-impostor-cards`
  Use when distant or repeated geometry in a Blender scene, such as trees, foliage or props, could be replaced by image cards on planes, or when such cards look wrong (dark flecks, bright fringes, weak backlight, rectangular haze).
- **blender-talkback** · folder: `skills/design/blender/blender-talkback`
  Use when the user asks you to check their Talkback messages in Blender (notes on objects or collections, written as a conversation with you), to answer or act on one, or when you need the user to look at specific objects (or the whole scene) and want to open a conversation on them yourself. Reads, answers and opens conversations, and can draw a picture of their objects, through the Talkback MCP or any Blender MCP's run-Python tool.
- **procedural-blender-nodes** · folder: `skills/design/blender/procedural-blender-nodes`
  Builds, debugs, and art-directs procedural Blender node systems from Python: Geometry Nodes generators and modifiers, Shader Node materials, simulation and repeat zones, analytic animation, and compositor looks, as readable node groups with artist controls that work on new input geometry. Ships nodekit (a graph builder and inspector), a tested NK node-group library (curve placement, shapes, scatter, motion, materials, post), templates, and a checker. Use when the user wants a Geometry Nodes setup, a procedural asset or generator in Blender, a bpy script that creates node trees, node-based materials or effects, or wants such a script fixed, ported to Blender 5.x, organised, or explained; also for recreating a reference (image, clip or description) as an editable node system. Not for Unity/Unreal/Houdini graphs, three.js, or plain mesh modelling without nodes.
- **rig-modular-characters** · folder: `skills/design/blender/rig-modular-characters`
  Turn an existing character design into a modular, animated 3D character with separate face and hair, fitted armor, a Blender control rig, baked hair and cloth, a Three.js viewer and a native 4K motion review. Use for a full build, retargeting a movement library, or repairing issues such as sliding feet, twisted wrists and cloth clipping.

## skills/design/delivery

- **publish-project-to-github** · folder: `skills/design/delivery/publish-project-to-github`
  Package a finished local project into an intentional GitHub repository, create a strong README and visual preview, push it safely, configure a public GitHub Pages URL when the project is compatible, and verify the deployed result. Use when a user asks to upload, publish, open-source, share, or turn a local HTML/CSS/JavaScript experiment or small web project into a documented GitHub repository with a live demo.

## skills/design/delivery/browser-capture

- **browser-video-recording** · folder: `skills/design/delivery/browser-capture/browser-video-recording`
  Create polished 60 fps 4:3 4K browser screen-recording style videos from Codex in-app browser captures, with browser-only crop, natural macOS cursor styling, deliberate click choreography, zoom-follow framing, ffprobe/thumbnail verification, and optional native recording compatibility checks. Use when the user asks to record or re-record browser actions, show cursor clicks and zooms, make Dribbble/UI inspiration or product demo recordings, or asks whether Codex, Playwright, or an MCP can produce a natural browser demo video.
- **frame-capture** · folder: `skills/design/delivery/browser-capture/frame-capture`
  Records any web page (three.js, WebGL, canvas, GSAP, CSS animation, scroll-driven video) to a perfectly smooth 60 fps MP4 by running the page on a virtual clock, one exact frame at a time, and puts two recordings against each other as a labelled stacked or side-by-side comparison. Use when someone wants a video of a site, a demo clip for X or YouTube, a scroll-through, a showcase reel of a 3D scene, or a "model A vs model B" comparison video. Also use when a screen recording of an animated page stutters or drops frames.
- **stitched-full-page-capture** · folder: `skills/design/delivery/browser-capture/stitched-full-page-capture`
  Capture or repair reliable full-page screenshots for lazy-loaded, scroll-animated, Framer, WebGL/canvas, or reveal-heavy web pages. Use when full-page screenshots are blank, gray, white, sparse, show a tiny content strip, disagree with a working scroll video, or when article evidence/section crops must be derived from a trustworthy full-page image.

## skills/design/delivery/demos-and-walkthroughs

- **html-demo** · folder: `skills/design/delivery/demos-and-walkthroughs/html-demo`
  Show an app working on a web page by drawing it live in HTML instead of recording it. A Mac-style window plays the app step by step, and every frame is a pure function of one clock, View(t), drawn on a fixed 1200 × 750 stage that one CSS scale fits to any width. The pointer is scripted, labels and pictures come from the real app, a steps bar sits under the window, it plays only while on screen, and reduced motion gets designed end frames. Use when someone wants a product demo, an animated app window or hero, a feature walkthrough, "the UI animated and simulated in HTML", "like a screen recording but HTML", an interactive product tour on a landing or download page, or wants to replace screen recordings, GIFs or MP4s of their UI with crisp live HTML. Also use to build many such windows at once with helper agents, or to scrub, freeze and screenshot them.
- **html-reel** · folder: `skills/design/delivery/demos-and-walkthroughs/html-reel`
  Turn a tweet, a video, a YouTube video or a landing page into a 9:16 reel (Instagram Reels, TikTok, Shorts) that says what the source says and looks like it, with every cut on a word. Read the source (its words, its media, its measured fonts and colours), pick a structure (a promo, a showcase, "found this", an explainer, before and after), write the script in the creator's voice from the source's own facts, make the voice with timestamps (their cloned ElevenLabs voice), then build the picture from HTML scenes drawn from one clock (window.__frame(t)) in the source's look, opening on its cover (the hook's best moment as the first frame), its demo video framed and cut to words, and assemble it in Fil's video editor over MCP. The creator is in it from the first draft as a placeholder in the camera layouts (a backlit studio silhouette) (full frame, a bubble, half the frame), swapped for their on-camera clips (their approved HeyGen Avatar 6 twin speaking the final voice; phone takes for a creator who records, with everything retimed to their own words by word anchors, t = W(τ)); a reel can also be faceless. Use when someone wants a reel, a short or a vertical video from a post, a thread, a launch, a landing page, a demo video or a YouTube video, "a reel like this one", or a talking-head promo cut to their own delivery.
- **landing-page-to-tutorial** · folder: `skills/design/delivery/demos-and-walkthroughs/landing-page-to-tutorial`
  Run the whole chain for a long YouTube tutorial (15 to 25 minutes) that starts by designing and building landing pages with a coding model and ends with the released video, its free pack, a short and the posts. It begins by asking the setup questions (length, what it teaches, which pages, first pass or polished builds, the look, how the creator appears, voice, music, sponsor rules), then plans, designs the pages, builds them with a logged prompt trail, records real demos, writes the script from checked facts, makes the film as a demo and not a presentation, checks the export, and hands each stage to the skill that owns it (making-of-film, youtube-video-release, long-video-to-short or room-short-9x16, sponsorship-campaign-board). Use when someone asks for a tutorial video from a landing page or a site build, "a tutorial like the last one", a long-form "how I built this page with AI" video, a sponsored build tutorial, or wants to know what to do next anywhere in that chain. For a 4 to 5 minute film of an already finished project use making-of-film alone; for a one-minute explainer use html-explainer-video.
- **long-video-to-short** · folder: `skills/design/delivery/demos-and-walkthroughs/long-video-to-short`
  Turn a finished long video (a tutorial, a making-of, a first impression) into a 60-second 9:16 short for Instagram Reels, YouTube Shorts and TikTok, at 1080 × 1920, 60 fps and under 30 MB, with you on camera as your HeyGen Avatar 6 twin. Script the useful part in your own voice, voice it with your cloned voice, time every caption word to its sound by phrases, crop the long video's own 4K footage for the backgrounds, draw headlines and word-by-word captions frame by frame in Python, have your Avatar 6 twin say the on-camera lines from the very same sound, cut the twin out and seat it in each scene, and only where a scene really needs it re-skin the twin with Higgsfield Genjutsu (a costume, a world's light). Render two cuts (Instagram ends on a comment keyword, Shorts and TikTok on "full video in the description"), check the rendered files (transcript, caption timing, loudness, silence, colour tags, size), score the animation with independent judges, then schedule the posts paused for the creator's yes. Use when someone asks for a short, a reel, a Short or a TikTok from a long video, "a 60 second version", "a social cut", "put me on camera with my avatar", or wants an existing short's captions, cut-out, lip sync, grade or posts fixed. For a "how I made this" short that shows the techniques on the live page use techniques-short; for a reel made from a tweet or a landing page use html-reel; for one scene of yourself inside a game world use genjutsu-scene.
- **making-of-film** · folder: `skills/design/delivery/demos-and-walkthroughs/making-of-film`
  Make Meng To's 4–5 minute "how I made X" YouTube film from a finished project or a brief, as the Greymourn Castle tutorial was made (Nov 2026) and as he ruled after it (19–23 Nov). A demo, not a presentation, with the exact real UI and real pages full frame for at least 25 % of the runtime; the film's look from the project's own palette and 4K captures, no invented UI; a plain grade-five script in his voice, every claim checked; his voice from the first second over the result (no silent cold open), hook, promise with chapter times, stack, numbered steps, where it falls short (tips, not failures, in sponsored parts), cost, what I'd keep, end card; every cut on the voice's words, cuts by default; him on camera 10–20 % (his approved HeyGen Avatar 6 twin, or his own takes of whole sentences, 5–30 s); his cloned voice with no tag; 4K60 render and export; blind judges; Fil edit; release hand-off. Use whenever Meng wants a tutorial, making-of, build log or "how I made this" video of his project, "a video like the Greymourn tutorial", or any stage of one (script, scenes, camera, twin, render, judging), even if he only says "make the tutorial video". Not for a 1-minute explainer (html-explainer-video), a reel (html-reel), clips of him alone (meng-digital-twin) or upload and covers (youtube-video-release).
- **stageshow** · folder: `skills/design/delivery/demos-and-walkthroughs/stageshow`
  Build faux product UI that looks like a real product, as a still illustration or an animated demo with a cursor. Browser and app windows, dashboards, phones, notifications, terminals, bento grids and cursor walkthroughs, framed, masked and cropped the way a marketing page, feature card or docs hero needs them. Use whenever someone wants a fake or mocked UI, a product demo or walkthrough animation, a hero or feature-card illustration of an app, a product shot in the style of a polished marketing site, or an animated cursor doing things in an interface, even if they never say "faux UI". React and plain CSS.

## skills/design/delivery/reference-breakdowns

- **html-to-interaction-prompts** · folder: `skills/design/delivery/reference-breakdowns/html-to-interaction-prompts`
  Convert a supplied HTML page or generated HTML reference into a screenshot-backed article containing multiple reusable interaction prompts. Use when the user provides an HTML file, exported page, generated-page.html, or local/live reference and asks to extract animation/interactions, create prompts, capture screenshots for each prompt, add them to an article, or commit the resulting article/assets.
- **url-to-motion-design** · folder: `skills/design/delivery/reference-breakdowns/url-to-motion-design`
  Turn a launch film, product video or post at a URL (an X or Twitter post, YouTube, Vimeo, a direct video link) into Fil HTML motion scenes. Captures the film's best 5 to 10 distinct motion-graphics shots as screenshots and clips, rebuilds each as an original Fil motion scene in its look with Fil's own words, polishes them with blind judges to 8/10, puts them in a section of the HTML motion scenes canvas, and shows them as a screening page and MP4s. Use when someone shares a video or a post and asks to capture its scenes, to get screenshots of its best shots, to add its scenes or style to the motion scenes library, or to make motion scenes like it, or says url to motion design, even if they only ask for the screenshots first.
- **video-to-superprompt** · folder: `skills/design/delivery/reference-breakdowns/video-to-superprompt`
  Turn a reference video into a super detailed recreation or inspiration prompt. Use when the user provides, mentions, uploads, links, or points to a video and asks to analyze the design, UI, animations, transitions, scroll interactions, typography, colors, assets, WebGL/Three.js, storytelling, section-by-section behavior, or to create a prompt/article that recreates the page, app, interaction, or motion system.

## skills/design/design-core

- **animate** · folder: `skills/design/design-core/animate`
  Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, which tool, which properties, which curve and duration, how it interrupts, how it exits. Writes the implementation. Use when asked to animate something, add motion, make a component feel alive, or build a transition. For critiquing existing motion use review-animations; for auditing a whole codebase use improve-animations.

## skills/design/design-review

- **audit-reference-originality** · folder: `skills/design/design-review/audit-reference-originality`
  Audit a website or digital experience against its supplied source references for originality and plagiarism risk. Use when Codex must compare current or historical site output with reference pages, capture packs, screenshots, copy, brands, numbers, images, assets, videos, layouts, motion, or code; raise evidence-backed red flags; distinguish common visual grammar from distinctive copying; and propose concrete fixes without making unsupported legal claims.
- **dream-loop** · folder: `skills/design/design-review/dream-loop`
  Build a game or app from a description so that a live screenshot matches a generated rendering. Use when the user says "dream loop" or asks for something built to a very high level of graphical fidelity.
- **emil-design-eng** · folder: `skills/design/design-review/emil-design-eng`
  Emil Kowalski's design-engineering philosophy for UI polish, component design, animation decisions, and the invisible details that make software feel great. Use when building or reviewing a UI component's interactions and polish (press and hover states, popover origin, tooltip timing, transitions vs keyframes, clip-path techniques, drag details) and no narrower skill fits.
- **impeccable** · folder: `skills/design/design-review/impeccable`
  Use when shaping, reviewing, steering or polishing any design target, or when the user names Impeccable.
- **jury** · folder: `skills/design/design-review/jury`
  Score any website the way an Awwwards jury would, from evidence alone. Screenshots every page type on desktop, a throttled phone and reduced motion, measures LCP, CLS, FPS, axe, keyboard focus and hover feedback, audits SEO and metadata, then a fresh critic that never sees the code scores Design, Usability, Creativity, Content and the six developer areas, with a ranked fix list. Use when someone asks to review, critique, score, rate or roast a website, portfolio or landing page, asks whether a site is good enough for Awwwards or Site of the Day, or wants design QA of a live URL or a local build. Not for building or redesigning a site; use /awwwards for that.

## skills/design/design-review/anti-slop

- **audit-ai-design-slop** · folder: `skills/design/design-review/anti-slop/audit-ai-design-slop`
  Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects. Use when the user wants evidence-backed design feedback, an anti-slop review, or a removal-first cleanup plan without a speculative redesign.
- **no-ai-design-slop** · folder: `skills/design/design-review/anti-slop/no-ai-design-slop`
  Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing websites, apps, screenshots, mockups, and design code. Use as a passive quality gate during UI work or for an explicit anti-slop cleanup; preserve the chosen art direction instead of forcing a neutral redesign.

## skills/design/design-review/motion-audits

- **find-animation-opportunities** · folder: `skills/design/design-review/motion-audits/find-animation-opportunities`
  Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't. Read-only; it proposes motion with exact values, it does not implement it. Use when the user asks "what could be animated here?" or wants to "make this feel more alive". For fixing existing animations, use improve-animations or review-animations instead.
- **improve-animations** · folder: `skills/design/design-review/motion-audits/improve-animations`
  Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans for other agents (or cheaper models) to execute. Read-only on source code — it plans improvements, it does not apply them. Use when the user asks to "improve the animations", "audit the motion", "make this app feel better", or wants a roadmap of animation fixes rather than a review of a single diff.
- **interrupt-ui** · folder: `skills/design/design-review/motion-audits/interrupt-ui`
  Make every animation interruptible — interrupt each one halfway, find the ones that jump, restart, ignore clicks, or block the page, and fix the cause. Use when an animation jumps or restarts when triggered quickly, when a dialog, menu, or drawer can't be closed while it's opening, when clicks are ignored until an animation finishes, or when asked to check whether animations are interruptible. For building a drag or swipe from scratch use gestures; for reviewing easing and duration use review-animations.
- **review-animations** · folder: `skills/design/design-review/motion-audits/review-animations`
  Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned.

## skills/design/design-review/web-fixes

- **fix-overscroll-border** · folder: `skills/design/design-review/web-fixes/fix-overscroll-border`
  Use when a page border moves or breaks during elastic overscroll.

## skills/design/image-generation

- **codex-gpt-image-2-5-flare** · folder: `skills/design/image-generation/codex-gpt-image-2-5-flare`
  Generate or edit artwork with built-in Codex image gen, especially transparent PNG ornaments, game sprites, emblems, and UI graphics. Use when the user requests GPT 2.5 Flare, /codex-gpt-image-2-5-flare, or this built-in transparent-asset workflow. Includes alpha verification, prompt preservation, and optional project integration.
- **image-perception-maps** · folder: `skills/design/image-generation/image-perception-maps`
  Generate depth, surface-normal, segmentation, and animation masks from an image for rendering, compositing, or interaction.

## skills/design/interaction

- **apple-design** · folder: `skills/design/interaction/apple-design`
  Apple's approach to interface design and fluid, physical motion, translated for the web. Use when building or reviewing gesture-driven UI, spring animations, drag/swipe/sheet interactions, momentum and interruptible transitions, translucent materials and depth, typography (optical sizing, tracking, leading), reduced-motion, or the design foundations (feedback, spatial consistency, restraint) behind Apple-style interfaces.
- **gestures** · folder: `skills/design/interaction/gestures`
  Build drag, swipe, and sheet interactions that track the finger 1:1 and stay interruptible. Use when building or fixing anything the user drags, swipes, flings, holds, or dismisses with a gesture — drawers, sheets, swipe-to-dismiss toasts and cards, drag-to-reorder, pull-to-refresh, hold-to-confirm — or when a gesture feels laggy, disconnected from the finger, jumps on release, or can't be caught mid-animation. Triggers on — gesture, drag, swipe, fling, sheet, snap points, Base UI Drawer, Vaul, Motion drag props, rubber-band, pull to refresh, hold to delete, touch-action, "doesn't follow my finger", "jumps when I let go", "can't grab it mid-animation".

## skills/design/layout

- **agency-grid-layout-minimal** · folder: `skills/design/layout/agency-grid-layout-minimal`
  Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image blocks, and subtle structural detail.
- **align-diagonal-guides** · folder: `skills/design/layout/align-diagonal-guides`
  Align vertical guide lines to responsive content edges. Join them with mirrored SVG diagonals, precisely centered outline squares and unobtrusive line entrances.
- **container-lines** · folder: `skills/design/layout/container-lines`
  Add vertical container-size guide lines with mini corner squares for precise, structured web layouts. Use when asked for container lines, measured layout guides, vertical boundary lines, editorial grid markers, or small corner-square frame details.
- **framed-grid-layout** · folder: `skills/design/layout/framed-grid-layout`
  Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section alignment. Use when asked for clean, neutral, precise, structured, editorial, technical, or guide-border web layouts.
- **image-first-grid-layout** · folder: `skills/design/layout/image-first-grid-layout`
  Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical overlays.
- **image-to-code** · folder: `skills/design/layout/image-to-code`
  Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze them, then implement the website to match them as closely as possible. In Codex, it must prefer large, readable, section-specific images instead of tiny compressed boards, generate fresh standalone images for sections or detail views instead of cropping old ones, avoid lazy under-generation, avoid cards-inside-cards-inside-cards UI, and keep the hero clean, spacious, readable, and visible on a small laptop.
- **split-layout-technical** · folder: `skills/design/layout/split-layout-technical`
  Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset surfaces.

## skills/design/layout/reflow

- **grid-to-stack** · folder: `skills/design/layout/reflow/grid-to-stack`
  Create or refine fluid UI transitions that transform a grid of tiles, cards, or discs into a layered stack.
- **layout-reflow** · folder: `skills/design/layout/reflow/layout-reflow`
  Animate nearby content as a featured item changes size or slot, or as an independent object passes through it. Use for layouts that make room for a changing item or shift text, cards, and labels around a moving object.
- **reflow-cluster** · folder: `skills/design/layout/reflow/reflow-cluster`
  Build expandable clusters of round items whose neighbors make room for focus and settle on dismissal. Use when live silhouette clearance, mass-sensitive collisions, exact restoration, or a varied resting arrangement matters.

## skills/design/mobile

- **mobile-native** · folder: `skills/design/mobile/mobile-native`
  Make a web app feel native on a phone — the small CSS and meta-tag fixes that separate "a website in a browser" from something that feels installed. Covers sticky hover states, tap highlight flashes, the 100vh bug, inputs that zoom the page, laggy taps, pull-to-refresh hijacking scroll, content under the notch, long-press selecting button text, carousels that scroll the wrong way, mismatched status bars, and the rule that you test on real hardware. Use when a web app is being built for or reviewed on mobile, when something "works in Chrome but feels wrong on my phone", when building a PWA, a bottom sheet, a carousel, a full-screen layout, or any touch interaction. For motion itself use animate; for React Native use animate-expo.

## skills/design/motion/animation-guides

- **animation-systems** · folder: `skills/design/motion/animation-guides/animation-systems`
  Use when designing or implementing product-grade web motion like Stripe, Linear, Apple, and Vercel. Covers motion principles, easing/duration defaults, choreography patterns, scroll/hover interactions, performance, accessibility (reduced motion), and implementation guidance.
- **animation-vocabulary** · folder: `skills/design/motion/animation-guides/animation-vocabulary`
  Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover opens" → Pop in; "the iOS rubber-band scroll" → Rubber-banding). Use when the user asks "what's it called when…", or describes a motion effect without knowing its name and wants the right word to prompt an AI or designer with. For naming an effect, not designing or building one.
- **choreograph** · folder: `skills/design/motion/animation-guides/choreograph`
  Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads as one intentional motion instead of a pile of separate animations. Use when building or fixing a staggered list, a hero entrance, a view swap inside a container, a multi-step flow, an element leaving while its siblings close the gap, a morph between rich states, or any interaction with several moving parts (icon + background + lines, panel + content, items flying into a target). Triggers on — stagger, sequence, choreography, "one after another", crossfade, AnimatePresence mode, hero entrance, multi-step, useAnimate, "feels mechanical", "too much going on", "feels slow to open".
- **gsap-skills** · folder: `skills/design/motion/animation-guides/gsap-skills`
  Use when animating with GSAP (tweens, timelines, ScrollTrigger, plugins, React or other frameworks, performance), or when the user names GSAP.
- **motion** · folder: `skills/design/motion/animation-guides/motion`
  Use when adding, fixing, previewing or auditing animation with Motion (framer-motion) in JS, React or Vue, or when the user names Motion or framer-motion.
- **motion-prompt** · folder: `skills/design/motion/animation-guides/motion-prompt`
  Motion Prompt (showheyohtaki.github.io/motion-prompt) is a numbered library of names for motion-graphics moves, camera moves and transitions, UI components, landing-page and web effects, photo looks and lighting, art styles for image generation, and diagrams and charts for slides, each with a moving sample, a spec of its timings and easing, and dependency-free Canvas 2D code. The main use: open the gallery for the user with the pick command, let them tick what they want, receive their picks, then rebuild exactly those in the project (Canvas, Remotion, CSS/SVG/Lottie, After Effects) or turn them into prompts for video or image models. Use when the user wants to see or choose from the library, e.g. "open the motion-prompt library", "show me the list", "what moves are there?", "I don''t know the name, let me pick", "motion-prompt のライブラリ出して", "一覧見せて", "どんな演出がある？", "分からないから選びたい"; when they paste picks copied from the gallery; or when they give element numbers, e.g. "use #012 and #045", "今のタイトルを #005 に差し替えて".
- **oil-motion** · folder: `skills/design/motion/animation-guides/oil-motion`
  Use when scroll, drag or pointer should drive an animation in which the subject itself changes, or when the user names Oil Motion.
- **remove-animations** · folder: `skills/design/motion/animation-guides/remove-animations`
  Find the animations an interface doesn't need and remove them — motion on keyboard actions, high-frequency surfaces, functional data, and decoration with no purpose — then clean up what they leave behind. Edits code, but only to subtract; it never adds or retunes motion. Use when the user says the app "feels slow", "has too much animation", "feels over-animated", wants to "tone down the motion", or asks what animations to remove. For finding places that should animate, use find-animation-opportunities; for fixing animations that should stay, use improve-animations or review-animations.
- **transitions-dev** · folder: `skills/design/motion/animation-guides/transitions-dev`
  Production-ready CSS transitions for web apps. Use when implementing notification badges, dropdowns, modals, panel reveals, page transitions, card resizes, number pop-ins, subtle number changes, text swaps, icon swaps, success checks, avatar group hovers, error state shakes, search/input clear, skeleton loaders, shimmer text, sliding tabs, tooltips, staggered text reveals, card hover tilt, plus-to-menu morph, accordions, toasts, like buttons, learn-more hovers, checkbox checks, spinning counters, toggles, AI thinking states, reasoning streams, streaming text, matrix dot loaders, or banner stacking. Triggers on "add a transition", "animate the dropdown", "make the modal open smoothly", "swap icon", "page slide", "stagger animation", "open / close transition", "make it animate", "fade between", "success animation", "form error", "shake on invalid", "hover lift", "avatar stack hover", "clear the search", "skeleton loader", "loading shimmer", "shimmer text", "sliding tabs", "segmented control", "tooltip", "reveal text", "tilt card", "3D hover tilt", "cursor glare", "plus to menu", "FAB morph", "accordion", "collapsible", "expand / collapse", "disclosure", "toast", "snackbar", "like button", "heart animation", "learn more arrow", "checkbox", "check animation", "spinning counter", "subtle number change", "live stat update", "odometer", "slot machine digits", "toggle", "switch", "thinking states", "AI status line", "agent reasoning", "reasoning stream", "streaming text", "stream words in", "matrix loader", "dot loader", "banner stack", "stacked toasts". Also "motion tokens", "scan for ad-hoc transitions", "replace hardcoded durations with motion tokens", "tokenize my animations", and the commands transitions reveal, transitions review, transitions apply, transitions refine.
- **transitions-polish** · folder: `skills/design/motion/animation-guides/transitions-polish`
  Polish and refine existing motion against the transitions.dev motion-token scale — duration, distance, scale, blur, and easing — plus the rules for WHEN each token applies (open/close asymmetry, hover-in vs hover-out, stagger offsets, and intent delays). An add-on to the transitions-dev skill, focused on tuning what already animates rather than adding new transitions. Use when the user asks to "polish my transitions", "refine the motion", "tune the timing / easing", "make the animation feel better / less janky", "tighten the durations", "fix the stagger", "align to the motion tokens", "audit the motion", "review my animations", "scan for ad-hoc transitions", "tokenize my animations", or runs the commands transitions review or transitions polish. Also drives the Refine panel's Small refinement feature. Triggers on "motion polish", "transition polish", "refine motion", "timing feels off", "too slow / too fast", "stagger", "delay", "open close timing", "hover in out".

## skills/design/motion/first-person-scenes

- **animate-human-and-robot-hands** · folder: `skills/design/motion/first-person-scenes/animate-human-and-robot-hands`
  Rig and repair believable first-person human, gloved and mechanical hand performances. Use for grip contact, thumb opposition, excess finger length and wrist-to-cuff continuity.
- **design-spatial-ar-readouts** · folder: `skills/design/motion/first-person-scenes/design-spatial-ar-readouts`
  Design augmented-reality typography, measurement brackets, reticles and status shapes for moving first-person footage. Use when a label needs to track a real object and remain legible.

## skills/design/motion/reveals

- **masked-reveal** · folder: `skills/design/motion/reveals/masked-reveal`
  Create masked staggered word reveals on scroll with GSAP ScrollTrigger. Use when headings, hero copy, section titles, or editorial text should reveal word-by-word through an overflow mask as they enter the viewport.
- **pixel-noise-text-reveal** · folder: `skills/design/motion/reveals/pixel-noise-text-reveal`
  Create a pixelated text entrance that resolves into sharp type. Use for a rising pixel reveal on a headline or a reveal that follows multiline reading order.
- **refractive-text-reveal** · folder: `skills/design/motion/reveals/refractive-text-reveal`
  Reveal a headline through a moving band that bends, stretches, and softens letter strokes. Use for glass-like, lens, or optical text reveals that settle into sharp text.
- **scroll-scrubbed-word-reveal** · folder: `skills/design/motion/reveals/scroll-scrubbed-word-reveal`
  Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and reduced-motion readability. Use for headlines, quotes, manifestos, product statements, onboarding messages, or editorial passages where scrolling should pace comprehension rather than simulate typing.
- **staggered-list-reveal** · folder: `skills/design/motion/reveals/staggered-list-reveal`
  Use when a vertical list should enter with a top-to-bottom stagger.
- **staggered-word-reveal** · folder: `skills/design/motion/reveals/staggered-word-reveal`
  Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport. Use for premium portfolio headlines, hero copy, section intros, and short marketing text that needs a cinematic staggered reveal with IntersectionObserver or in-view detection.

## skills/design/motion/scroll-animation

- **animation-on-scroll** · folder: `skills/design/motion/scroll-animation/animation-on-scroll`
  Create an on-scroll animation trigger using IntersectionObserver with Tailwind-friendly animation classes and keyframes. Use when asked for scroll-reveal, animate-on-scroll, or sequencing element animations when they enter the viewport.
- **cinematic-gsap-lenis-motion-system** · folder: `skills/design/motion/scroll-animation/cinematic-gsap-lenis-motion-system`
  Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. Use for luxury editorial websites, creative studio portfolios, Awwwards-style interactions, smooth scroll reveals, staggered text, parallax, pinned sections, magnetic hover states, custom cursors, and mouse-reactive layered movement.
- **cinematic-scroll-storytelling** · folder: `skills/design/motion/scroll-animation/cinematic-scroll-storytelling`
  Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, sticky card stacks, parallax backgrounds, scroll-scrubbed transitions, footer reveals, and immersive preloaders. Use when analyzing or building premium editorial scroll experiences, sticky project stacks, kinetic typography, or section-by-section storytelling.
- **gsap-scrolltrigger-storytelling** · folder: `skills/design/motion/scroll-animation/gsap-scrolltrigger-storytelling`
  Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and immersive section transitions.
- **horizontal-scroll-scenes** · folder: `skills/design/motion/scroll-animation/horizontal-scroll-scenes`
  Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input. One pure function turns scrollY into scene, dwell and move, so forward, reverse, scrollbar drags, fast skips and reload at depth all land on the right frame. Covers dwell versus transition budgets, a burn-wipe or pan between scenes, chapter index and progress UI, glide-to-scene links that skip intermediate scenes, keyboard and reduced-motion behaviour. Use for horizontal scrollytelling, multi-scene product tours, "scroll down to travel sideways", chapter carousels driven by the wheel, or any piece where a wheel-jacked slider keeps breaking on touch, keys, refresh or back.
- **scroll-progress-timeline** · folder: `skills/design/motion/scroll-animation/scroll-progress-timeline`
  Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive collapse, semantic fallback, and reduced-motion behavior. Use for onboarding, checkout, roadmaps, recipes, case studies, service processes, histories, or narratives where progress through the sequence should become visible while scrolling.
- **scroll-scrubbed-object-handoff** · folder: `skills/design/motion/scroll-animation/scroll-scrubbed-object-handoff`
  Choreograph a reversible scroll handoff between layered illustrations, transforming a held object into multiple moving pieces that land in a second scene.
- **scroll-scrubbed-visual-sequence** · folder: `skills/design/motion/scroll-animation/scroll-scrubbed-visual-sequence`
  Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, or DOM renderers. Use for hero transformations, product assembly, interface state walkthroughs, object rotation, diagrams, or photo sequences that must move forward and backward with native scrolling.
- **scroll-world-storytelling** · folder: `skills/design/motion/scroll-animation/scroll-world-storytelling`
  Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three renderers: scrubbed video, a real-time Three.js world, or semantic HTML/SVG data and typography. Use when the user asks for a scroll world, fly-through landing page, article-to-website transformation, animated planet, data scrollytelling, video-scrubbed page, connected visual journey, or story-led alternative to ordinary stacked sections.

## skills/design/motion/shot-design

- **cinematic-visual-transformation** · folder: `skills/design/motion/shot-design/cinematic-visual-transformation`
  Create cinematic visual transformations for websites and interactive experiences. Use for product transformations, scene reveals, or authored motion sequences that need to play on a page.
- **design-motion-for-shot-transitions** · folder: `skills/design/motion/shot-design/design-motion-for-shot-transitions`
  Design motion graphics and shot transitions driven by a prop, reflection, silhouette or gesture. Use for match cuts, directional blur and chromatic aberration in an edited film.
- **direct-procedural-short-films** · folder: `skills/design/motion/shot-design/direct-procedural-short-films`
  Plan and edit a code-rendered 3D short around character intent, visual motifs, shot order and sound. Use when individually convincing shots need to tell one story.

## skills/design/motion/text-and-marquees

- **marquee-loop** · folder: `skills/design/motion/text-and-marquees/marquee-loop`
  Apply seamless infinite marquee loops using duplicated items.
- **space-type** · folder: `skills/design/motion/text-and-marquees/space-type`
  Use when a design wants animated or generative type (title cards, hero words, posters, motion typography) or the user names Space Type Generator.

## skills/design/page-styles/dark-and-glass

- **blue-laser-clean-glass-layout** · folder: `skills/design/page-styles/dark-and-glass/blue-laser-clean-glass-layout`
  Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure.
- **dark-blue-contrasting-clean** · folder: `skills/design/page-styles/dark-and-glass/dark-blue-contrasting-clean`
  Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow.
- **dark-glass-clean-layout** · folder: `skills/design/page-styles/dark-and-glass/dark-glass-clean-layout`
  Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained atmospheric depth.
- **dither-laser-dark-mode** · folder: `skills/design/page-styles/dark-and-glass/dither-laser-dark-mode`
  Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere.
- **framed-tech-dark-border-gradient** · folder: `skills/design/page-styles/dark-and-glass/framed-tech-dark-border-gradient`
  Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome atmosphere.
- **glass-dark-mode-clock** · folder: `skills/design/page-styles/dark-and-glass/glass-dark-mode-clock`
  Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing.
- **glass-dark-ui** · folder: `skills/design/page-styles/dark-and-glass/glass-dark-ui`
  Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask. Use when asked for glass cards, frosted dark hero sections, blur panels, or dark UI systems with gradient/glow borders.
- **mesh-gradient-dark-blue-clean** · folder: `skills/design/page-styles/dark-and-glass/mesh-gradient-dark-blue-clean`
  Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed sections, CTAs, and motion. Use when the interface needs a near-black navy foundation, procedural blue mesh atmosphere, disciplined minimal structure, and infrastructural or planetary depth.

## skills/design/page-styles/editorial

- **design-neoclassical-pages** · folder: `skills/design/page-styles/editorial/design-neoclassical-pages`
  Translate painted and engraved references into responsive neoclassical landing pages with paper surfaces, editorial type and working HTML controls.
- **documentary-brutalist-agency** · folder: `skills/design/page-styles/editorial/documentary-brutalist-agency`
  Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white chapters, exposed grids, documentary imagery, irregular collages, restrained parallax, brutalist navigation, and accessible FAQ controls.
- **editorial-tech** · folder: `skills/design/page-styles/editorial/editorial-tech`
  Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and restrained accent color.
- **light-mode-paper-technical** · folder: `skills/design/page-styles/editorial/light-mode-paper-technical`
  Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and restrained accent signals.
- **neoclassical-ledger-ui** · folder: `skills/design/page-styles/editorial/neoclassical-ledger-ui`
  Design parchment editorial interfaces with neoclassical object paintings, ledger typography and printed rules. Use for art-directed portfolios, finance showcases, or studio case studies.

## skills/design/page-styles/experimental-tech

- **bright-green-tech-system-webgl** · folder: `skills/design/page-styles/experimental-tech/bright-green-tech-system-webgl`
  Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL visualization zone.
- **funky-purple-container-tech** · folder: `skills/design/page-styles/experimental-tech/funky-purple-container-tech`
  Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic focal objects.
- **high-contrast-skeuomorphic-clean** · folder: `skills/design/page-styles/experimental-tech/high-contrast-skeuomorphic-clean`
  Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal accents.
- **tech-green-dark-mode-modern** · folder: `skills/design/page-styles/experimental-tech/tech-green-dark-mode-modern`
  Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, and restrained glow.

## skills/design/page-styles/product-and-saas

- **blue-cloudy-clean-modern** · folder: `skills/design/page-styles/product-and-saas/blue-cloudy-clean-modern`
  Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium typography.
- **clean-minimal-beige-light-mode** · folder: `skills/design/page-styles/product-and-saas/clean-minimal-beige-light-mode`
  Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant low-contrast structure.
- **nested-container-clean-agency** · folder: `skills/design/page-styles/product-and-saas/nested-container-clean-agency`
  Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, and restrained accent color.
- **operational-enterprise-ai** · folder: `skills/design/page-styles/product-and-saas/operational-enterprise-ai`
  Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, exceptions, and rollback. Use for dark cinematic heroes, hairline grids, metric pauses, expandable solution rows, case-study evidence, security proof, and qualified demo or waitlist handoffs.
- **orange-clean-paper-saas** · folder: `skills/design/page-styles/product-and-saas/orange-clean-paper-saas`
  Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration surfaces.

## skills/design/project-workflows

- **deploy** · folder: `skills/design/project-workflows/deploy`
  Use only when the user asks to deploy or publish the page to its hosting branches. Commits the page as a file on each branch, which deploys on push. Never run it as part of another skill or on your own.
- **graph-memory-manager** · folder: `skills/design/project-workflows/graph-memory-manager`
  Maintains project memory as selectively readable nodes with nested parent folders and cross-references. Use for saving, organizing, restructuring, or upgrading existing graphs after skill updates. Routine reading follows AGENTS.md.
- **iterate-until-verified** · folder: `skills/design/project-workflows/iterate-until-verified`
  Apply a prompt-agnostic execution and verification loop to any substantial task while preserving the original request. Use when the user asks to fan out work, use subagents or independent reviewers, loop until done, benchmark against references, apply a harsh critic, compare candidates blind, improve an existing prompt with verification, or continue until explicit quality gates pass.

## skills/design/svg-illustrations/editorial-and-flat

- **illustration-bold-pop** · folder: `skills/design/svg-illustrations/editorial-and-flat/illustration-bold-pop`
  Draws hand-authored SVG spot illustrations in a bold pop-geometric style for design and coding scenes. Identifying traits: a thick navy outline on every shape, solid navy extrusions that always step down-right, saturated flat fills (hot pink, lemon, aqua, violet, mint, lime) textured with navy hatching and dots, and a dense overlapping cluster of chunky props (browser windows, pinwheel tiles, iso cubes, lightning bolts) around one slim cartoon character. Covers palette, line weights, extrusion and union-outline techniques, a JS helper for the repeated marks, characters and hands, composition and a render-and-critique loop. Use when someone asks for bold pop, pop geometric, retro pop, memphis-style, navy-outline, chunky outlined or loud colourful illustrations, or for empty states, onboarding, 404 or error pages, blog headers, feature spots and marketing cards in that look.
- **illustration-flat** · folder: `skills/design/svg-illustrations/editorial-and-flat/illustration-flat`
  Draws flat vector illustrations as SVG cards (480x360): slim, long-limbed people acting out one design or coding moment with one hero prop. Identified by no outlines on big shapes, thin white fold strokes as the only shading, navy only for hair, sneakers and a few hairlines, small heads (about 1:7) with big hands and white sneakers, and sparse floating confetti with no ground line, in lavender, indigo, sunshine yellow, coral and mint. Covers the measured palette, stroke numbers, character construction (tapered limbs, separated fingers, thumb side), poses, props, composition and a tested parts kit. Use when asked for flat illustrations, flat vector people, outline-free or no-outline characters, modern or corporate flat art, empty states, onboarding screens, 404 or error pages, coming-soon pages, blog headers, feature spots or marketing cards.
- **illustration-flat-with-black** · folder: `skills/design/svg-illustrations/editorial-and-flat/illustration-flat-with-black`
  Draws flat vector spot illustrations of tall, long-legged people doing design and coding things, with solid black as a main colour. Traits: no outlines on coloured fills; black as big solid shapes (hair, trousers, shoes, devices) and as thin detail lines; denim blue, leaf green, sun yellow and tomato red on cream skin; dot eyes, round glasses and blush; big shoes on one thin black ground line; two stars and two plus-sparkles as the only decor. Covers palette, line weights, characters, heads, hands, props, composition and a parts helper for limbs, shoes, heads, hands and paper props. Use when someone asks for flat illustration with black, flat people or character illustration, friendly product or SaaS illustration, or art for empty states, onboarding, 404 and error pages, blog headers, feature spots, marketing cards or app screens in this style.
- **illustration-framed-panel** · folder: `skills/design/svg-illustrations/editorial-and-flat/illustration-framed-panel`
  Draws original design-and-coding scenes as SVG cards (480x360) in a framed-panel cartoon style. Identifying traits are a soft pastel card with a periwinkle-violet panel framed in thin navy, outline-only clouds and a pale lavender floor band with dashes inside it; L-shaped corner brackets outside two corners; white speech bubbles, UI cards and bushes that break out over the frame edge; and a semi-real character with a thin navy outline (1.25 px), muted flat fills, navy hair with violet highlights, blush and short paired hatch marks. Covers people working with laptops, screens, UI parts and devices. Use when someone asks for a framed panel, window-frame or picture-frame illustration, pastel violet cartoon, outlined flat character scene, empty-state, onboarding or 404 art, a blog header, a feature spot, a support, about or team page illustration, or a marketing card with a person.
- **illustration-teal-spot** · folder: `skills/design/svg-illustrations/editorial-and-flat/illustration-teal-spot`
  Draws original spot illustrations of one hero object as SVG cards (480x360) in a teal-on-white style. Identifying traits are a single object in a fixed oblique 3/4 view showing top, front and right faces; white main faces with teal only on side faces and accents; thin dark-teal outlines on every edge; a hard, unblurred deep-teal drop shadow pushed down-right; and two to four small floating extras (coins, tilted UI cards, badges) with their own hard shadows, plus 4-point sparkles. No people. Covers design and coding concepts as objects: keyboards, databases, git graphs, inboxes, devices. Use when someone asks for a teal spot, teal icon illustration, isometric spot object, 3D line spot, empty-state art, onboarding step art, a 404 or error spot, a feature spot, a blog header object, a marketing card or a product icon scene in teal, mint or green-teal.

## skills/design/svg-illustrations/line-and-isometric

- **illustration-halftone-line** · folder: `skills/design/svg-illustrations/line-and-isometric/illustration-halftone-line`
  Draws hand-authored SVG spot illustrations in a halftone line style for design and coding scenes. Identifying traits are a confident black line with a slight hand wobble and contours left open, grey tones made only of fine halftone dots clipped to shapes, a few solid black masses (hair, leaves, a bag, a black tee), warm off-white paper and no colour at all. Covers the two-ink palette, line weights, the open-contour and stipple techniques, a seeded compiler that turns tone tags into dot fills, rubbery long-limbed characters and expressive hands, doodles, floor pools and a render-and-critique loop. Use when someone asks for halftone, stipple, dotted, risograph-like, newsprint, black-and-white, monochrome line, editorial line or zine-style illustrations, or for empty states, onboarding, 404 pages, blog headers, feature spots and marketing cards in that look.
- **illustration-ink-sketch** · folder: `skills/design/svg-illustrations/line-and-isometric/illustration-ink-sketch`
  Draws hand-inked cartoon critters and living objects as SVG cards (480x360), each acting out a coding or design idea. Identified by thick black brush-pen outlines that swell and taper and break into separate strokes, loose marker-and-watercolour fills that slip past the line, diagonal hatching instead of solid shadow, huge googly eyes with two specular dots, and stray ink hairs and flecks, in tomato red, leaf green, sunflower yellow, sky blue and teal on white. Covers palette, brush numbers, mascot construction (eyes, blush, mouths, 3-finger hands), props, ground patches and a tested, seeded brush kit. Use when asked for ink sketch, hand-drawn, brush pen, sketchy, doodle, marker or watercolour-cartoon illustrations, googly-eyed mascots or critters, playful empty states, onboarding, 404 or error pages, loading states, blog headers, feature spots or marketing cards.
- **illustration-isometric-mono** · folder: `skills/design/svg-illustrations/line-and-isometric/illustration-isometric-mono`
  Draws true-isometric diorama illustrations of developer and design workspaces in one green ramp, generated as SVG with a bundled scene kit. Traits: one rounded off-white slab with a faceted bevelled edge; every face filled by the way it faces (top lightest, right darkest) from five greens; 0.9 deep-green outlines on every edge; dense fine repeated detail (rack units, ribs, vents, keys, code lines); soft green shadows and glows on the slab. Covers projection, shading, line weights, object vocabulary, layout and the iso.mjs kit (racks, databases, laptops, containers, cards, badges, books, plants, cables, status tower). Use when someone asks for isometric illustration, an iso scene, 2.5D tech art, monochrome or green isometric art, a server room, dev stack or cloud picture, or art for empty states, onboarding, 404 pages, blog headers, feature spots or marketing cards in this style.
- **illustration-line-interior** · folder: `skills/design/svg-illustrations/line-and-isometric/illustration-line-interior`
  Draws original hand-written SVG spot scenes in the Line interior style, wide airy rooms or terraces where slim, realistic people do design and coding work. A thin uniform indigo outline (1.4 px at 480 wide) runs around mostly white fills. Sparse flat accents (teal, sage, coral, mustard, lavender, peach wood) cover under 7% of the card. Pale lavender 1 px background decor (brick clusters, pendant lamps, framed posters) sits behind, and a long floor line with end dashes runs under it all. Covers the palette, line weights, heads and hands from a parts toolkit, composition and a render-critique loop. Use when asked for line-art, thin-line or outline illustrations, indigo line art, office, desk, home-workspace, remote-work or team scenes, or interior spot illustrations for empty states, onboarding screens, 404 pages, blog headers, feature spots, landing sections or marketing cards.
- **illustration-one-line** · folder: `skills/design/svg-illustrations/line-and-isometric/illustration-one-line`
  Draws original hand-written SVG spot illustrations in the One-line style, joyful action figures doing design and coding work. One continuous uniform black line (2.3 px at 480 wide) loops and doubles back to draw the whole figure. Flat coral, periwinkle and white patches sit behind the line, wobbly and deliberately knocked 2–6 px out of register like a misprinted riso. Tops carry coral stripe lines, and there is no ground plane, only a squiggle, a curl or a few speed strokes, all on warm beige paper. Covers the palette, a route-building toolkit (tube limbs, hand and shoe loops, wobble patches, masks), poses, composition and a render-critique loop. Use when asked for one-line, single-line, continuous-line, misregistered, riso-style or playful doodle illustrations, for empty states, onboarding, 404 pages, blog headers, feature spots, launch announcements or marketing cards.
- **illustration-outlined-cartoon** · folder: `skills/design/svg-illustrations/line-and-isometric/illustration-outlined-cartoon`
  Draws original hand-authored SVG spot illustrations in an outlined cartoon style for design and coding subjects. Identifying traits: a warm near-black ink outline on every flat fill in three weights (2.5 / 2 / 1.5 px), tapered ink slivers for folds, brows and finger splits, big-headed characters with huge white eyes, thick brows, open smiles and pink blush, blob hair with white highlight dashes, and a small decor set of "+" sparkle crosses, outline rings, squares and coloured dots on a transparent card. Covers one character with one hero prop, gripping and holding hands, sneakers, clothing folds and UI props. Use when someone asks for an outlined, inked, comic, sticker or doodle-style cartoon, a friendly character or mascot, or a spot illustration for an empty state, onboarding, 404 or error page, success state, blog header, feature spot or marketing card.

## skills/design/svg-illustrations/paint-and-print

- **illustration-grainy-gouache** · folder: `skills/design/svg-illustrations/paint-and-print/illustration-grainy-gouache`
  Draws original cosy animal scenes as hand-authored SVG cards (480x360) in a grainy gouache, risograph-like style. Identifying traits are flat shapes with no outlines on a hot-pink card; soft 3-4 stop gradient shading on every rounded form, darker toward edges and base; a fine dark multiply grain that gathers at each shape's edges; a chalky purple-pink shadow pooled under the group; and big glossy eyes with cream star highlights, framed by grained autumn leaves and sparse cream sparkles. It covers design and coding moments with one cute animal at a laptop, monitor, desk, window, mug or book stack. Use when someone asks for grainy, gouache, riso, risograph, textured, cosy, cozy, autumn, hygge, storybook or children's-book style animal art, or for an empty state, onboarding step, 404 page, blog header, feature spot or marketing card with a warm handmade feel.
- **illustration-two-colour-brush** · folder: `skills/design/svg-illustrations/paint-and-print/illustration-two-colour-brush`
  Draws original design and coding scenes as hand-authored SVG cards (480x360) in a two-colour brush-marker style. Identifying traits: thick wobbly black marker lines with blobby ends, built as filled ribbons; one second ink, mint green, in flat blocks that slip 2-10 px off the line like a misregistered print; solid black hair, trousers and shoes with mint highlight dashes; and a crinkly squiggle camo on cream areas, all on warm cream paper. Characters are chunky, with profile heads, big noses, dot eyes, big hands and feet. It covers people coding, thinking, carrying and resting with laptops, mugs, chairs and rubber ducks. Use when someone asks for brush, marker, felt-tip, two-colour, duotone, riso-print, zine, mint-and-black or doodle illustrations, or for empty states, onboarding, 404 pages, blog headers, feature spots or marketing cards with a bold hand-made look.
- **illustration-vintage-emblem** · folder: `skills/design/svg-illustrations/paint-and-print/illustration-vintage-emblem`
  Draws original hand-authored SVG badge illustrations in a vintage emblem style for design and coding subjects. Identifying traits: a seven-colour screen-print palette (green-black ink, cream, terracotta, sand, tan, pale, a touch of teal) with no gradients; one chunky hero object in thick 3.6 px ink outlines, shaded with woodcut gouges and lit with pale streaks; a terracotta sun disc behind it, cut free by a 7.5 px cream keyline; a hard horizontal edge slicing the scene into a dark splash band with cream droplets punched out; a heavy condensed wordmark over a letterspaced serif tagline. Covers lockups, hero objects, gulls, splash bands and lettering. Use when someone asks for a vintage emblem, retro badge, crest, logo-style, screen-print, poster, sticker, patch or merch-style illustration, or a badge card for a team, event, release, empty state, 404 page, blog header or marketing card.

## skills/design/technical-linework

- **anatomy** · command: `npx skills add wheresryan22/anatomy -a claude-code -a codex -y`
  Use when the user wants an interactive isometric illustration of a machine or complex system, or names Anatomy.
- **hairline-adopt** · folder: `skills/design/technical-linework/hairline-adopt`
  Use when someone has an SVG (an icon, a logo, an illustration) and wants it as a Hairline figure, or runs /hairline-adopt with a file. Reads the drawing, rebuilds its object as an isometric line figure on the engine of @lucasmarkes/hairline, and gives it a gesture that answers the pointer.
- **hairline-create** · folder: `skills/design/technical-linework/hairline-create`
  Use when someone asks for a new Hairline figure, or runs /hairline-create with an idea. Draws one isometric line figure that answers the pointer, in the style and on the engine of @lucasmarkes/hairline, and hands it over as a single self-contained HTML file.
- **heritage-blueprint** · command: `npx skills add tanglele110-hash/heritage-blueprint-skill -a claude-code -a codex -y`
  Use when the user wants a blueprint-style 3D web page of a heritage building, landmark or relic, or a page that merges several such models, or names Heritage Blueprint.
- **technical-wireframe-info-layout** · folder: `skills/design/technical-linework/technical-wireframe-info-layout`
  Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark diagnostic framing.

## skills/design/threejs

- **ultra-text** · command: `npx skills add Makio64/ultra-text --skill ultra-text -a claude-code -a codex -y`
  Use when rendering HTML and CSS text in a Three.js WebGPU scene with ultra-text, or when the user names ultra-text.

## skills/design/threejs/cameras-and-orbits

- **3d-orbit-inspect-demo** · folder: `skills/design/threejs/cameras-and-orbits/3d-orbit-inspect-demo`
  Make a 3D object lean around on hover and open a full inspect view on click. Hover is a damped, bounded camera lean; click lifts the piece off its bench into the hand, where you drag to turn it, coast, dolly with wheel or pinch, and put it back with Esc, click-away or a Close button. Use for product, object, joinery and portfolio pieces in Three.js where a hover orbit and click-to-full-view must not fight each other; use webgl-3d-object for a floating hero mesh with no inspect mode, and 3d-virtual-tour for a camera path through a place.
- **add-mouse-driven-orbit** · folder: `skills/design/threejs/cameras-and-orbits/add-mouse-driven-orbit`
  Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, look-at, and small object rotations. Use for passive cinematic 3D heroes, pointer-responsive scenes, organic model parallax, and interactive depth where OrbitControls would feel like a product viewer.
- **block-first-person-camera-motion** · folder: `skills/design/threejs/cameras-and-orbits/block-first-person-camera-motion`
  Animate a first-person Three.js camera for motivated head turns, tabletop push-ins and precise landings. Use when the virtual camera drifts, floats or loses the action.
- **control-camera-lenses** · folder: `skills/design/threejs/cameras-and-orbits/control-camera-lenses`
  Add photographic focal length, sensor fit, subject tracking and depth-aware shallow focus to a Three.js scene. Use for lens selectors, dolly and zoom shots, eye focus, and sharp deterministic film exports.
- **endless-riding-parallax** · folder: `skills/design/threejs/cameras-and-orbits/endless-riding-parallax`
  Use for motorcycle rides and endless runners that need nearby ground to pass quickly while a distant castle or mountain range moves slowly.
- **scroll-fisheye-dolly-zoom** · folder: `skills/design/threejs/cameras-and-orbits/scroll-fisheye-dolly-zoom`
  Use for a scroll or pinch camera that widens from a normal lens into a mild fisheye while the rider, vehicle or portrait stays framed.

## skills/design/threejs/environments

- **3d-falling-leaves** · folder: `skills/design/threejs/environments/3d-falling-leaves`
  Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, and camera-aware recycling. Use for 3D autumn leaves or drifting foliage in Three.js and similar scenes; use falling-leaves for a 2D canvas overlay.
- **3d-four-seasons** · folder: `skills/design/threejs/environments/3d-four-seasons`
  Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without rebuilding the world. Use for seasonal controls, architectural walkthroughs, and outdoor scenes with four-season transitions.
- **3d-sky-rays** · folder: `skills/design/threejs/environments/3d-sky-rays`
  Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground spill, and scalable post-processing. Use for rays of light from the sky, sunlight through trees or roofs, and golden-hour architectural scenes.
- **3d-ultra-realistic-water** · folder: `skills/design/threejs/environments/3d-ultra-realistic-water`
  Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at its own pixel footprint, plus Fresnel sky-cube and planar reflections, subsurface light through the crests, HDR sun glitter, Jacobian lace foam, a Kelvin wake, hull foam, buoyancy queries and aerial perspective into the sky's horizon haze. Use for shallow creeks, water around rocks, seas, oceans, sunset or daylight water, sun glitter paths, ship or boat scenes, wakes, coastal flyovers and any 3D scene with a moving camera and a water horizon. Includes the approved water from Pirate Ship Sunset as a reusable module and demo.
- **3d-underwater-god-rays** · folder: `skills/design/threejs/environments/3d-underwater-god-rays`
  Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts converge on the sun, parallax with the camera and carry rippling caustic streaks, with a shimmering surface underside, a sun that wobbles through the ripples, and the same light dappling fish as they swim through the beams. Use for underwater scenes, oceans seen from below, aquariums, reefs, kelp forests, diving and shipwreck scenes, schools of fish, sunbeams or light shafts through water, caustics, "rays of light shining through the ocean", or watery ripples on a background. Includes a reusable module and the Blue Hour sardine-school demo.
- **animate-procedural-birds** · folder: `skills/design/threejs/environments/animate-procedural-birds`
  Build and animate a small bird in Three.js with a recognizable species silhouette, folding wings, independent head and tail motion, grounded toes and a shadow that holds up in close shots. Use for perching, takeoff, flight and landing in wildlife scenes.
- **cozy-interiors** · folder: `skills/design/threejs/environments/cozy-interiors`
  Use when the user asks for a cozy interactive 3D interior as a web page (a kitchen, a living room, a mixed space, any room), or for changes to one built with this skill.
- **depth-atmosphere** · folder: `skills/design/threejs/environments/depth-atmosphere`
  Add depth-dependent fog, haze, or illuminated atmosphere to a 3D scene or photograph.
- **forest-floor-specimen** · folder: `skills/design/threejs/environments/forest-floor-specimen`
  Model an animated 3D botanical study with fern fronds, folded pinnae, a moss cushion and grounded stones for a light editorial Journey section.
- **interactive-topography** · folder: `skills/design/threejs/environments/interactive-topography`
  Create thin elevation contours for a historical map and a raised relief view with interactive years, localized hover highlights and a press-triggered seismic particle wave. Use for timeline atlases and topographic section backgrounds.
- **light-threejs-backgrounds** · folder: `skills/design/threejs/environments/light-threejs-backgrounds`
  Build a real Three.js background with directional light, atmospheric depth and restrained pointer parallax while keeping live foreground headings and controls readable. Use for cinematic landing page backgrounds.
- **perching-butterfly** · folder: `skills/design/threejs/environments/perching-butterfly`
  Animate a small 3D butterfly that banks in flight, approaches an actual plant surface, settles with hinged wings and takes off when disturbed.
- **threejs-rain** · folder: `skills/design/threejs/environments/threejs-rain`
  Add falling rain to a Three.js scene or photograph, water on the camera lens, or rain hitting interface controls.
- **vantajs** · folder: `skills/design/threejs/environments/vantajs`
  Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js).
- **webgl-landing-steering** · folder: `skills/design/threejs/environments/webgl-landing-steering`
  Use when creating or refining WebGL-heavy landing pages and you need to steer toward a specific visual outcome (premium, technical, playful, cinematic) while balancing conversion clarity, performance, and implementation complexity.
- **world-taste** · folder: `skills/design/threejs/environments/world-taste`
  Art direction, real reference photos and a real-browser visual check for 3D worlds built in three.js, react-three-fiber or WebGPU, so a scene reads as a real place at a real time of day instead of a tech demo. Covers terrain, sky and light, water, grass, trees, props, characters, motion, audio and shipping a recording. Use whenever building, improving or reviewing a 3D scene, browser game world, environment, landscape, city, level, cinematic or diorama. Not for 2D UI, charts or flat illustration.

## skills/design/threejs/examples-and-techniques

- **mesh3d** · folder: `skills/design/threejs/examples-and-techniques/mesh3d`
  Use when planning a website or landing page with a Three.js look and real examples of 3D sites would help, or when the user names mesh3d.
- **threejsai** · folder: `skills/design/threejs/examples-and-techniques/threejsai`
  Use when planning a Three.js, WebGL or WebGPU page, effect or scene and working examples with source would help, or when the user names threejsai.
- **threeui** · folder: `skills/design/threejs/examples-and-techniques/threeui`
  Use when a page could use a Three.js or WebGL look (3D buttons, shader backgrounds, animated heroes) and you want to see what exists first, or when the user names ThreeUI.

## skills/design/threejs/materials-and-rendering

- **2-5d-image** · folder: `skills/design/threejs/materials-and-rendering/2-5d-image`
  Give a still image apparent depth and limited viewpoint movement for an interactive object, illustration, or scene.
- **3d-cloth-material** · folder: `skills/design/threejs/materials-and-rendering/3d-cloth-material`
  Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the texture, hems with thickness, stitches, seams, frayed edges, fold occlusion, dye and wear variation, and light passing through thin fabric. Use for linen, silk, wool, canvas, curtains, banners, cloaks, tablecloths, tapestries or any 3D drape that currently looks like a plastic sheet, a stretched texture, or a flat coloured plane.
- **3d-high-resolution-textures** · folder: `skills/design/threejs/materials-and-rendering/3d-high-resolution-textures`
  Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, anisotropic filtering, and progressive asset delivery. Use for detailed wood, stone, fabric, foliage, and architectural close-ups without excessive download or GPU memory costs.
- **3d-metal-material** · folder: `skills/design/threejs/materials-and-rendering/3d-metal-material`
  Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with roughness-varied finishes (polished, brushed anisotropic, aged with patina and worn edges) lit by a dark HDR studio of real bright window cards prefiltered with PMREM. Use when metal looks like grey plastic, a dull blur, or a black hole; when blades, tools, rings, ingots, hardware or product metal need reflections with edges and structure; or when a finish needs scratches, streaks, fingerprints and bevels that catch light.
- **3d-paper-material** · folder: `skills/design/threejs/materials-and-rendering/3d-paper-material`
  Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a torn deckle edge with frayed fibres, four-layer thickness, a rolled corner and crease, ink that wicks along the fibres, toasted aged edges, contact shadows and back-lit translucency. Use for a hung sheet, scroll, page, label, shoji pane or card that must survive a macro close-up, or when paper looks like a flat white plane, has ruler-straight edges, no thickness, or does not glow when lit from behind. Use 3d-wood-material, 3d-cloth-material or 3d-metal-material for those materials, and paper-cinder-transition for burning paper.
- **3d-realism-with-dream-loop** · folder: `skills/design/threejs/materials-and-rendering/3d-realism-with-dream-loop`
  Raise a three.js scene toward a realism target with a scored loop, the way Andon's 3D home was pushed toward "8 out of 10 in terms of quality and realism". Covers a scorecard out of 10 per part, a target picture per part, rounds with before and after screenshots and a written verdict, one part changed per round, fresh blind judges and paired A/B judging, real assets where code-built ones stall (Blender-built GLBs, CC0 Poly Haven scans, skies and plants), idle progressive refinement so the still view is beautiful and motion stays cheap, a frame budget with 0 frames when idle, and an honest stop when the scores plateau. Built around Dream Loop by Anshu Chimala. Use when someone asks to make a three.js or WebGL scene more realistic, "get everything to 8 out of 10", "improve every part until 8/10", to score or judge 3D views, to run a dream loop on a scene, or to compare two builds of a model.
- **3d-retina-resolution** · folder: `skills/design/threejs/materials-and-rendering/3d-retina-resolution`
  Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, correct pointer coordinates, and measured quality fallbacks. Use for blurry WebGL output, 2x rendering, high-resolution previews, and display-density changes.
- **3d-wood-material** · folder: `skills/design/threejs/materials-and-rendering/3d-wood-material`
  Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool marks, end grain, and oil, wax, or lacquer finishes, so the grain follows the form and survives macro close-ups without image textures. Use for wood boards, benches, carved panels, tool handles, joinery, floors, and any request to make 3D wood look real, detailed, or less like a tiled photo or plastic.
- **light-photorealistic-threejs-sets** · folder: `skills/design/threejs/materials-and-rendering/light-photorealistic-threejs-sets`
  Bring a Three.js film set toward photographic realism through scale, geometry, material wear, grounding and lighting. Use when props or background surfaces look synthetic in the final camera.
- **multi-view-2-5d-image** · folder: `skills/design/threejs/materials-and-rendering/multi-view-2-5d-image`
  Create interactive viewpoint changes from multiple images of the same object or scene.
- **octahedral-impostors** · folder: `skills/design/threejs/materials-and-rendering/octahedral-impostors`
  Use when the user wants a 3D mesh drawn cheaply in the web as an octahedral impostor, billboard or flat-card stand-in: many distant trees, rocks, buildings or props in three.js.
- **paint-on-surfaces** · folder: `skills/design/threejs/materials-and-rendering/paint-on-surfaces`
  Create interactive paint, ivy, moss, goo, or other effects that adhere to a moving or image-derived surface.
- **relight-painted-surfaces** · folder: `skills/design/threejs/materials-and-rendering/relight-painted-surfaces`
  Add interactive lighting to a photograph, painting, sprite, or holographic card using surface maps while the image stays registered.
- **relight-windblown-portraits** · folder: `skills/design/threejs/materials-and-rendering/relight-windblown-portraits`
  Create a portrait with Seedream 5.5, isolate a true transparent PNG, relight it on pointer movement and animate windblown strands with anchored roots. Use for interactive photo heroes and still character art.
- **separate-photo-lights** · folder: `skills/design/threejs/materials-and-rendering/separate-photo-lights`
  Make individual lights in a photograph independently dimmable or switchable using edited image variants.

## skills/design/threejs/mesh-scans

- **3d-survey-scan** · folder: `skills/design/threejs/mesh-scans/3d-survey-scan`
  Add a replayable world-space survey pulse to an existing Three.js scene. Use for a cyan scanner that briefly traces mesh edges and passes over solid architecture, terrain or water while the camera and gameplay stay live.
- **build-point-cloud-scan** · folder: `skills/design/threejs/mesh-scans/build-point-cloud-scan`
  Build animated 3D scans from actual mesh topology in Three.js or WebGL. Use for a city survey pulse, a staged construction reveal, or a character swap where dots and wireframe travel across the surface before it resolves.
- **build-wireframe-scan-reveal** · folder: `skills/design/threejs/mesh-scans/build-wireframe-scan-reveal`
  Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away. Use for wireframe scanning, radial mesh reveals, survey pulses, holographic assembly, topology intros, and 3D model entrances where a plain opacity wipe does not explain the form.
- **project-scan-ui** · folder: `skills/design/threejs/mesh-scans/project-scan-ui`
  Animate a laser-like optical scan from a Three.js subject into a glass UI, with a shared reveal edge, directional motion blur, timed words and rules, and a usable held state.
- **project-surface-dot-grids** · folder: `skills/design/threejs/mesh-scans/project-surface-dot-grids`
  Create perspective-correct dotted scans on windows, walls and floors in Three.js or tracked footage. Use for an AR reveal that stays attached to the environment during camera motion.
- **scroll-mesh-survey** · folder: `skills/design/threejs/mesh-scans/scroll-mesh-survey`
  Scrub a narrow topology scan across a visible 3D object and its companion editorial figures. Use when a scroll gesture should disclose surface structure in both directions.

## skills/design/threejs/physics

- **glsl-studies** · folder: `skills/design/threejs/physics/glsl-studies`
  Use when a three.js or WebGL page needs a procedural material, terrain, water, fur, fabric, mineral, volume or VFX look made from math alone, or when the user names glsl-studies or gokayfem's shaders.
- **gooey-blob-system** · folder: `skills/design/threejs/physics/gooey-blob-system`
  Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form. Use overlapping circles combined with a Gaussian blur and color matrix filter to produce a continuous, organic mass. The forms should visually fuse and separate based on proximity. Focus on filter-driven merging (blur + threshold effect), soft organic boundaries with no hard edges, multiple independent shapes behaving as one system, and smooth continuous motion that feels fluid and cohesive.

## skills/design/threejs/product-inspection

- **3d-feature-objects** · folder: `skills/design/threejs/product-inspection/3d-feature-objects`
  Build a responsive feature grid with individual lit 3D objects that turn on hover and ease back into their composed poses. Use for product instruments, tools, or other small interactive illustrations inside HTML cards.
- **exploded-view** · folder: `skills/design/threejs/product-inspection/exploded-view`
  Builds interactive 3D explainers of how a machine or product works, in three.js, with a staged exploded view driven by a slider or scroll, x-ray shells, a section cut through the casing, labels pinned to parts with leader lines that never cover the model, and hover or click to pick parts. Works on code-built models and loaded GLB files. Use for "show how it works", teardown or cutaway pages, product anatomy, engine, motor, gearbox, camera, phone or vehicle internals, technical education pages, or turning a 2D cutaway drawing into an interactive 3D one.
- **model-threejs-control-icons** · folder: `skills/design/threejs/product-inspection/model-threejs-control-icons`
  Model and light detailed Three.js icons for small interface controls. Use for miniature objects, physically based materials, and a reusable high-density icon atlas.
- **webgl-3d-object** · folder: `skills/design/threejs/product-inspection/webgl-3d-object`
  Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle rotation, and floating motion. Use when a page needs a faceted 3D hero object or product-like visual with real lighting instead of CSS transform tricks.

## skills/design/threejs/scene-building

- **3d-construction-sequence** · folder: `skills/design/threejs/scene-building/3d-construction-sequence`
  Animate existing Three.js architecture or equipment assembling from a structural wireframe into finished solids. Use for a replayable 3D build, fabrication sequence or staged reconstruction with rigid parts and synchronized shadows.
- **3d-high-poly-models** · folder: `skills/design/threejs/scene-building/3d-high-poly-models`
  Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare suitable runtime LODs and loading. Use when a user requests high polygon counts, ultra-realistic models, detailed architectural assets, or removal of visibly faceted geometry.
- **build-threejs-scroll-worlds** · folder: `skills/design/threejs/scene-building/build-threejs-scroll-worlds`
  Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM story, and interactions evolve across authored chapters. Use for 3D scrollytelling, scroll-driven WebGL worlds, camera journeys, interactive portfolios, product stories, exhibitions, explainers, game or film microsites, spatial narratives, and multi-scene websites where native scroll should travel through one continuous place. Not limited to landing pages.
- **model-procedural-3d-cars** · folder: `skills/design/threejs/scene-building/model-procedural-3d-cars`
  Model a playable fleet directly in Three.js from front, side and rear references. Fit body panels, wheel arches, glazing, lamps, cockpit and traffic detail levels on one measured chassis.
- **threejs** · folder: `skills/design/threejs/scene-building/threejs`
  Use when writing or fixing three.js code (scenes, cameras, renderer, geometry, materials, lighting, textures, loaders, shaders, animation, interaction, post-processing, performance, React Three Fiber, glTF optimization), or when the user names three.js.
- **threejs-assets** · folder: `skills/design/threejs/scene-building/threejs-assets`
  Use when a three.js scene needs a ready-made model (props, street furniture, interiors, roads, vehicles, nature) and a free web-optimized GLB from threejsassets.com would do.
- **threejs-scene** · folder: `skills/design/threejs/scene-building/threejs-scene`
  Builds real-time 3D websites in three.js from code alone, with no model files. Covers buildings and landmarks, vehicles, machines, landscapes and product studies made of procedural geometry (profile sweeps, lathes, instancing), canvas textures, shader patches, a physically based sky and sun, soft shadows, ambient occlusion and bloom, light presets, camera vantages and flights, quality tiers, and a starter that runs at 60 fps. Use when someone asks for a 3D website, a three.js scene, a WebGL hero, an interactive 3D model of a real place or object, a "3D version" of something, or when an existing three.js page looks flat, plasticky, aliased, washed out or slow.

## skills/design/threejs/scene-particles

- **hover-particle-dissolve** · folder: `skills/design/threejs/scene-particles/hover-particle-dissolve`
  Make a hovered 3D surface break into grains around the actual pointer hit and reassemble when the pointer leaves. Use for interactive product models, hero sculptures, or specimen viewers.
- **travel-through-particles** · folder: `skills/design/threejs/scene-particles/travel-through-particles`
  Use for forward motion through pollen, seeds or rain below moving 3D cloud layers. Tie the atmosphere to the terrain and the light.

## skills/design/ui

- **branching-sidebar** · folder: `skills/design/ui/branching-sidebar`
  Use when a docs sidebar or table of contents should track the current section with a branching line and a dot, as on Hairline’s Skills page.
- **contour-cutout** · folder: `skills/design/ui/contour-cutout`
  Use when a surface should curve inward around another object, creating a notch or negative-space cutout along an edge or corner.
- **fonts** · folder: `skills/design/ui/fonts`
  Use when choosing typefaces or font pairings for a page, brand or design direction, or when the user names Fontshare or Fontjoy.
- **number-details** · folder: `skills/design/ui/number-details`
  Add decorative 01, 02, 03 numeric detail markers.

## skills/design/ui/buttons-and-menus

- **moss-glass-controls** · folder: `skills/design/ui/buttons-and-menus/moss-glass-controls`
  Build Sylva-style dark glass action pills and woodland cards with an inset rim, pale icon well and a gradient that travels around the edge on hover.
- **segmented-field-menu** · folder: `skills/design/ui/buttons-and-menus/segmented-field-menu`
  Create an inset upper-right navigation dock with compact icon-and-label segments, a pale selected segment and a matching footer dock for an editorial landing page.
- **shade-glass-button-press** · folder: `skills/design/ui/buttons-and-menus/shade-glass-button-press`
  Add fingertip-local press deformation and a refractive release wave to a glass button. Use for taps, held presses, rim shimmer, and synchronized icon or text response.
- **ui-sdk-setup** · folder: `skills/design/ui/buttons-and-menus/ui-sdk-setup`
  Use when a page needs a hard accessible widget (combobox, date picker, menus, tree, drag-to-reorder), or when the user names UI SDK.

## skills/design/ui/component-libraries

- **21st-components** · folder: `skills/design/ui/component-libraries/21st-components`
  Use when a React page needs a ready-made section, card or theme from 21st.dev, or when the user names 21st.dev.
- **aceternity** · folder: `skills/design/ui/component-libraries/aceternity`
  Use when a React page needs an animated Aceternity UI piece (spotlight, 3D card, beams, bento grid), or when the user names Aceternity.
- **base-ui** · folder: `skills/design/ui/component-libraries/base-ui`
  Use when building accessible, unstyled React controls or a custom design system, or when the user names Base UI.
- **coss-ui** · folder: `skills/design/ui/component-libraries/coss-ui`
  Use when building styled React application controls on Base UI and Tailwind, or when the user names coss ui.
- **craftwork-components** · folder: `skills/design/ui/component-libraries/craftwork-components`
  Use when searching across multiple React component libraries for a visual or interaction, or when the user names Craftwork components.
- **dice-ui** · folder: `skills/design/ui/component-libraries/dice-ui`
  Use when a React app needs a data grid, file upload, color picker, stepper or other composable shadcn/ui control, or when the user names Dice UI.
- **fancy-components** · folder: `skills/design/ui/component-libraries/fancy-components`
  Use when a React page needs cursor-reactive typography, physics effects, image trails, SVG filters or animated marquees, or when the user names Fancy Components.
- **kokonut-ui** · folder: `skills/design/ui/component-libraries/kokonut-ui`
  Use when building a React AI chat, agent interface or surrounding app controls, or when the user names Kokonut UI.
- **magicui** · folder: `skills/design/ui/component-libraries/magicui`
  Use when a React page needs an animated Magic UI piece (marquee, bento grid, border beam, text animation, device mock, animated background), or when the user names Magic UI.
- **motion-brew** · folder: `skills/design/ui/component-libraries/motion-brew`
  Use when a React app needs animated cards, forms, charts, menus or buttons, or when the user names Motion Brew.
- **motion-primitives** · folder: `skills/design/ui/component-libraries/motion-primitives`
  Use when a React page needs animated text, border trail, spotlight, tilt, dock, morphing dialog or progressive blur effects, or when the user names Motion-Primitives.
- **orev-kit** · folder: `skills/design/ui/component-libraries/orev-kit`
  Use when a React page needs an animated, interactive widget (toggle, menu, date picker, card fan, swipe to delete, chat composer) from Kit, or when the user names Kit or kit.orevbajohn.me.
- **pick-ui-library** · folder: `skills/design/ui/component-libraries/pick-ui-library`
  Pick the library for a frontend task from a curated list — primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, state, styling.
- **prompt-kit** · folder: `skills/design/ui/component-libraries/prompt-kit`
  Use when building or restyling an AI chat or agent interface (prompt input, messages, streaming text, reasoning, tool calls, sources, loaders), or when the user names prompt-kit.
- **react-bits** · folder: `skills/design/ui/component-libraries/react-bits`
  Use when a React page needs an animated text, cursor, hover, card or background effect, or when the user names React Bits.
- **skiper-ui** · folder: `skills/design/ui/component-libraries/skiper-ui`
  Use when a React page needs an unusual animated interaction such as a dynamic island, image reveal or cursor effect, or when the user names Skiper UI.
- **tailark** · folder: `skills/design/ui/component-libraries/tailark`
  Use when building a marketing site from React sections or pages with shadcn/ui, or when the user names Tailark.
- **thinking-orbs** · folder: `skills/design/ui/component-libraries/thinking-orbs`
  Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library. Use when a chat, copilot, voice, search, generation, or tool-running interface needs a semantic working, searching, solving, listening, composing, or shaping state; when replacing a generic spinner with an AI activity orb; or when implementing the library's size, theme, speed, pause, reduced-motion, and canvas behavior.
- **uiverse** · folder: `skills/design/ui/component-libraries/uiverse`
  Use when a page needs an animated micro-interaction (button, loader, toggle, checkbox, card, input) or the user wants ideas from Uiverse.
- **velora-ui** · folder: `skills/design/ui/component-libraries/velora-ui`
  Use when a React landing page needs animated components or complete marketing sections, or when the user names Velora UI.

## skills/design/ui/glass

- **liquid-glass** · folder: `skills/design/ui/glass/liquid-glass`
  Adds liquid glass UI to a React app with Liquid Glass UI (bilalgursen/liquid-glass). Copy-paste components drawn in WebGL2, one verb each, installed as the real files instead of re-implemented. Use when the user asks for liquid glass, glassmorphism with real refraction, Apple-style glass, glass buttons, cards or widgets, glass tabs, sliders, switches, toggles or checkboxes, glass selects, menus, popovers, dialogs, modals, accordions or search fields, gooey or droplet buttons, slide to confirm / slide to pay / slide to unlock, a whole screen built from glass controls, or mentions Liquid Glass UI.
- **refract-liquid-glass** · folder: `skills/design/ui/glass/refract-liquid-glass`
  Build sharp, draggable liquid-glass panels that bend a live backdrop through a rounded glass lip. Use for scene-aware refraction, responsive rim reflections, and elastic panel motion.
- **refract-rain-glass** · folder: `skills/design/ui/glass/refract-rain-glass`
  Build liquid glass buttons and panels over a moving scene with wet edges, chromatic refraction, press response and legible HTML labels. Use when the glass must distort real background detail.

## skills/design/ui/icons

- **find-icons** · folder: `skills/design/ui/icons/find-icons`
  Use when the user asks to find, pick, download or add icons, logos, emoji, 3D or animated icons for a project.
- **icon-design** · command: `npx skills add Jaksenc/icon-design --skill icon-design -a claude-code -a codex -y`
  Design, match, align, and audit product icons and custom SVG families.

## skills/design/ui/surface-styling

- **beam-glow-states** · folder: `skills/design/ui/surface-styling/beam-glow-states`
  Create React loading, processing, selected, current, focus, and pressed states with the border-beam package's animated edge glow. Use when a card, button, input, tab, option, task panel, or agent surface needs a restrained traveling or breathing beam; includes installation, imports, prop selection, state wiring, reduced motion, accessibility, and performance and layout guardrails.
- **beautiful-shadows** · folder: `skills/design/ui/surface-styling/beautiful-shadows`
  Apply exact Tailwind arbitrary shadow utilities for polished, layered neutral elevation. Use when compact cards, controls, panels, popovers, hero media, feature callouts, or modal-like containers need refined shadows without default Tailwind shadow scales or colored tinting.
- **corner-diagonals** · folder: `skills/design/ui/surface-styling/corner-diagonals`
  Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells. Use when a design needs precise geometric framing, sci-fi UI surfaces, clipped-corner controls, or engineered sharp containers instead of rounded pills or plain rectangles.
- **css-alpha-masking** · folder: `skills/design/ui/surface-styling/css-alpha-masking`
  Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image). Use when asked for alpha masks, fade edges, or CSS mask gradients.
- **css-border-gradient** · folder: `skills/design/ui/surface-styling/css-border-gradient`
  Apply subtle gradient-border treatments for premium web surfaces. Use when cards, pricing panels, nav bars, modals, buttons, or hero surfaces need a refined edge highlight without a loud glow.
- **gradient-border-flashlight** · folder: `skills/design/ui/surface-styling/gradient-border-flashlight`
  Add a pointer-driven flashlight across card groups that lights both the surface and the nearest segment of each gradient border, including adjacent cards across gutters. Use for subtle page-wide hover interactions.
- **liquid-metal-border** · folder: `skills/design/ui/surface-styling/liquid-metal-border`
  Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package. Use when buttons, icon controls, chips, tabs, cards, or selected surfaces need a metallic active, selected, hover, focus, or premium border; when implementing the MetalFx component from metal.jakubantalik.com; or when troubleshooting its presets, themes, strength, glow, reflections, sizing, radius, animation, accessibility, SSR, or performance.
- **progressive-blur** · folder: `skills/design/ui/surface-styling/progressive-blur`
  Create a layered CSS progressive blur (top or bottom) using multiple backdrop-filter masks for depth and softness. Use when asked for “progressive blur”, “gradient blur overlay”, or stepped blur masks that fade from an edge of the viewport.

## skills/design/visual-effects

- **canvas-ui** · folder: `skills/design/visual-effects/canvas-ui`
  Use when a page needs a shader or WebGL effect over real HTML (liquid, glass, ripple, ASCII, dither, glitch, fire, frost), or when the user names Canvas UI.
- **create-photo-grid-ripples** · folder: `skills/design/visual-effects/create-photo-grid-ripples`
  Give a flat photograph a 3D appearance using a depth-warped triangular grid, hover highlights and a click or tap that scatters dots and refracts the photograph. Use for image interactions without a 3D model.
- **puddle-ripples** · folder: `skills/design/visual-effects/puddle-ripples`
  Animate rain impacts and ripples on puddles or other shallow water in a 3D scene or photograph.
- **render-eyewear-and-lens-distortion** · folder: `skills/design/visual-effects/render-eyewear-and-lens-distortion`
  Build and animate first-person spectacles, refractive glass and peripheral vision effects. Use when putting on glasses should visibly change the view through the lenses.

## skills/design/visual-effects/animated-backgrounds

- **atmosphere-background** · folder: `skills/design/visual-effects/animated-backgrounds/atmosphere-background`
  Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom.
- **background-grid-webgl** · folder: `skills/design/visual-effects/animated-backgrounds/background-grid-webgl`
  Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax.
- **corner-lasers** · folder: `skills/design/visual-effects/animated-backgrounds/corner-lasers`
  Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog.
- **dither-background** · folder: `skills/design/visual-effects/animated-backgrounds/dither-background`
  Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering. Use when a page needs an atmospheric near-black dither field, broad organic waves or cloud masses, and restrained gray-white highlights behind framed UI, hero content, or data overlays.
- **falling-leaves** · folder: `skills/design/visual-effects/animated-backgrounds/falling-leaves`
  Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and with its sideways slip driven by that same tumble. Covers the 2-D canvas build and the instanced-3-D variant, where leaves are recycled from, density-versus-count maths, depth layering, colour under a tone-mapped composite, reduced motion, and visibility pausing. Use for autumn maple, sakura petals, blossom, ash, snowfall shapes, or any drifting foliage where a generic particle field reads as confetti.
- **webgl-laser** · folder: `skills/design/visual-effects/animated-backgrounds/webgl-laser`
  Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog around the beam. Use only for laser background effects, not full page layout, copy, generic hero scenes, particles, or unrelated motion systems.

## skills/design/visual-effects/image-effects-and-reveals

- **animate-ink-landscapes** · folder: `skills/design/visual-effects/image-effects-and-reveals/animate-ink-landscapes`
  Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash. Use for illustrated hero and footer backgrounds.
- **displacement-map-transition** · folder: `skills/design/visual-effects/image-effects-and-reveals/displacement-map-transition`
  Use when one image should turn into another through a watery WebGL warp (hover card, gallery or slide swap), or when the user names a displacement or liquid transition.
- **dither-ascii-ink-hover** · folder: `skills/design/visual-effects/image-effects-and-reveals/dither-ascii-ink-hover`
  Reveal warm dither dots and ASCII marks beneath the pointer on an illustration using intersecting CSS masks. Use for a printed, holographic inspection effect with a one-pass scan.
- **paint-ink-on-scroll** · folder: `skills/design/visual-effects/image-effects-and-reveals/paint-ink-on-scroll`
  Animate a transparent background drawing as it first enters the viewport. Use a subject-specific brush path, irregular bristles and wet-to-dry ink for maps, architecture and illustrations on scroll.
- **reveal-hover-effect** · folder: `skills/design/visual-effects/image-effects-and-reveals/reveal-hover-effect`
  Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask. Use for hover-to-color, before-and-after, x-ray, material, texture, product-detail, and illustrated hero effects where a desaturated or embossed base image should remain visible while another treatment follows an eased pointer.
- **reveal-ink-on-hover** · folder: `skills/design/visual-effects/image-effects-and-reveals/reveal-ink-on-hover`
  Build a local ink-proof reveal under the pointer on a painting or transparent cutout, with aligned artwork, soft brush edges, touch interaction and a keyboard alternative.

## skills/design/visual-effects/particle-effects

- **add-shader-cursor-trail** · folder: `skills/design/visual-effects/particle-effects/add-shader-cursor-trail`
  Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a DotGrid, finished with chromatic ripples and film grain, and protected by static, touch, accessibility, SSR, and performance fallbacks. Use when a user asks for this shader mouse effect, a halftone cursor trail, an interactive WebGPU hero/contact background, or a reusable cursor-following shader layer in React, Next.js, Vue, Svelte, Solid, or plain web projects.
- **ambient-section-particles** · folder: `skills/design/visual-effects/particle-effects/ambient-section-particles`
  Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, pointer disturbance, visibility pausing, responsive limits, and reduced-motion fallbacks. Use for petals, leaves, snow, sparks, confetti, dots, paper, icons, or brand fragments that support a section's mood without obscuring content.
- **build-interactive-particle-trail** · folder: `skills/design/visual-effects/particle-effects/build-interactive-particle-trail`
  Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional keyboard-triggered bursts. Use for interactive particle trails, pollen lifted from a surface, dust disturbed by a pointer, hover particle bursts, and discrete motes whose spacing must stay consistent at different gesture speeds.
- **pointer-trail-emitter** · folder: `skills/design/visual-effects/particle-effects/pointer-trail-emitter`
  Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a flick draws the same continuous ribbon as a crawl instead of breaking into scattered dots. Covers sub-segment placement, the ring-buffer ordering trap, the idle breath a distance emitter needs, anchoring the trail to the screen in a 3-D scene, scaling scatter against the plane it hangs on, coasting instead of stopping dead, touch and reduced-motion fallbacks, and why moving the emitter to a DOM overlay to raise its z-index costs more than it buys. Use for cursor wisps, pointer sparks, embers, magic trails, comet tails, plankton, dust, or any mote trail that must stay legible however fast the hand moves.
- **pollen-pointer-trail** · folder: `skills/design/visual-effects/particle-effects/pollen-pointer-trail`
  Emit a sparse, distance-spaced trail of airborne pollen from the pointer over a woodland scene, with depth drift, short lives and bounded particles.
- **shaders-cursor-ripples** · folder: `skills/design/visual-effects/particle-effects/shaders-cursor-ripples`
  Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library's ImageTexture and CursorRipples components. Use when a hero, gallery, or media panel needs a water-ripple mouse effect; when replacing a drifting CSS spotlight or flashlight reveal; or when a prompt says to borrow only the shader interaction from a Shaders.com reference while preserving the current brand, image, copy, and layout.

## skills/design/web-testing

- **animation-performance** · folder: `skills/design/web-testing/animation-performance`
  Keep web animations inside the frame budget — animate composite-only properties, keep motion off the main thread when the page is busy, and find the cause when an animation drops frames. Use when an animation is janky, choppy, stutters, or drops frames; when choosing which property to animate; when deciding between CSS and JS animation on performance grounds; or when reaching for `will-change` or GPU layers. For choosing easing, duration, or whether to animate at all use animate; for reviewing motion as a whole use review-animations.
- **break-ui** · folder: `skills/design/web-testing/break-ui`
  Try to break a piece of UI by feeding it worst-case data — long names, unbreakable emails, one-letter names, missing fields, huge counts, zero items, long labels, non-Latin text, emoji, extreme numbers — then render it behind a "Demo data / Worst case" toggle and report everything that broke, with the fix for each. Use when the user asks to stress-test, break, or find edge cases in a component or screen, or to "try the worst case". For visual design critique use emil-design-eng; for motion use review-animations.
- **fix-layout-shift** · folder: `skills/design/web-testing/fix-layout-shift`
  Find and fix every layout shift in an app — content that jumps when fonts, images, or data arrive, buttons that move right before you click them, text that changes width when a number updates, and shifts that happen after interaction, not just on load. Loads every page on a slow connection with the cache disabled at mobile and desktop widths, records each shift with the elements that moved, fixes the cause instead of the symptom, and records a before/after video of every fix. Use when asked to find, audit, or fix layout shift, CLS, jumping or jumpy content, janky loading, "the button moved when I clicked", or flicker on load. For motion that feels wrong use review-animations; for dropped frames use animation-performance.
- **optimize-web-animations** · folder: `skills/design/web-testing/optimize-web-animations`
  Profile, audit, and optimize frontend page performance with emphasis on animation work, memory-leak risks, long-session slowdowns, CSS animations, canvas/WebGL requestAnimationFrame loops, marquees, skeletons, GSAP/Three/Matter effects, timers, listeners, and observers. Use when the user asks to make animations performant, pause offscreen animations, look for memory leaks, profile pages that slow the computer over time, fix janky scrolling, reduce CPU/GPU use, or repeat the "only play in view" optimization on React/Vite/Next/frontend pages using Codex Browser.
- **performance-profiling** · folder: `skills/design/web-testing/performance-profiling`
  Guide performance profiling for Apple platform apps with Instruments, Xcode diagnostics, and MetricKit. Use when investigating app hangs, stutters, high CPU, memory leaks, memory growth, OOM crashes, slow launch, battery drain, thermal issues, App Store performance readiness, or when adding os_signpost and measurement hooks.
- **site-check** · folder: `skills/design/web-testing/site-check`
  Verifies a 3D or animated web page in real headless browsers before anyone else sees it. Shoots every view, light state and scroll position at desktop, tablet and phone widths in Chromium and WebKit (Safari), measures frame time, draw calls and triangles, catches page errors, failed requests, blank WebGL canvases, horizontal overflow and reduced-motion behaviour, and builds one contact sheet. Use after building or changing any three.js, WebGL, canvas, scroll-driven or animated page, before publishing or recording it, or when someone asks "does it work", "check it on mobile", "why is it slow" or "test it in Safari".

## skills/design/website-planning

- **awwwards** · folder: `skills/design/website-planning/awwwards`
  Build award-caliber websites from a one-line prompt such as "make me a portfolio, my name is Ana". Uses the bar of sites that win Awwwards Site of the Day as a quality standard. Covers concept, art direction, typography, motion choreography, WebGL, page transitions, real content, SEO, accessibility and performance, then visual QA in a browser. Next.js by default, Astro for animation-heavy static showcases, or the stack the project already uses. Use for portfolios, studio or agency sites, personal sites, product or brand launches, landing pages that must impress, and any request for an award-winning, premium, immersive, creative or "insane" website. To only score or review a site without changing it, use /jury.
- **build-awwwards-quality-sites** · folder: `skills/design/website-planning/build-awwwards-quality-sites`
  Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, standout heroes, GSAP choreography, one smooth-scroll engine, optional Three.js shaders, honest icon and logo sourcing, photo avatars, accessibility, and performance safeguards. Use when a user asks for an Awwwards-quality, premium, cinematic, interactive, high-concept, or motion-led website, or explicitly requests this visual and motion system.
- **design-taste-frontend** · command: `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -a claude-code -a codex -y`
  Use when building or restyling a company, product, shop or SaaS site with real photos, or when the user names design-taste-frontend.
- **lapa-ninja** · folder: `skills/design/website-planning/lapa-ninja`
  Use when planning a landing page and real examples of its sections, hero and page flow would help, or when the user names Lapa Ninja.

## skills/hermes

- **assignment-tiers** · folder: `skills/hermes/assignment-tiers`
  Use when a Hermes agent hands work to another Hermes profile or subagent, and when reviewing what one handed back.

## skills/learning

- **teach-electrical-engineering** · folder: `skills/learning/teach-electrical-engineering`
  Teach electrical engineering through pasted topics, diagrams, and problems when the user asks for a lesson, tutoring, or guided practice. Use small visual steps, graphical progress, and answer checks. Ordinary engineering design or troubleshooting without a teaching request does not activate this skill.
- **teach-math** · folder: `skills/learning/teach-math`
  Teach mathematics through problems supplied by the user when they ask for a lesson, tutoring, or guided practice. Use visual explanations and interactive understanding checks. Ordinary mathematical answers without a teaching request do not activate this skill.
- **teach-me** · folder: `skills/learning/teach-me`
  Use when the user asks for a lesson or guided practice.
- **visual-lesson** · folder: `skills/learning/visual-lesson`
  Use when the user asks for a lesson, explainer, or visual explanation as an HTML page, or when a lesson would teach better as an animated, interactive visual. Produces one self-contained HTML lesson for self-study: clear pictures in the style of a maths and science explainer video, with short, plain explanations.

## skills/skill-management

- **web-technique-to-skill** · folder: `skills/skill-management/web-technique-to-skill`
  Turn a visual or interaction technique you already built into a reusable web-design skill, by isolating the one mechanism that makes it work while reproducing its approved reference exactly around that focus, and packaging it with a demo that proves both the mechanism and the visual fidelity. Covers finding the mechanism, naming the technique plainly, disclosing the verified runtime and renderer, auditing reference layers, carrying real numbers instead of adjectives, preserving owned staging, keeping expensive gotchas, declaring the boundary against neighbouring skills, and browser-verifying before claiming it works. Use when a page, canvas scene, shader, scroll effect, layout system, or hover interaction turned out well and should become a skill rather than staying in one project.
- **writing-skills** · folder: `skills/skill-management/writing-skills`
  Use before writing, editing or reviewing any skill or file in a skill's folder, including turning a workflow into a skill or editing project instructions that load one.

## skills/software-development

- **security-audit** · folder: `skills/software-development/security-audit`
  Use when asked to audit an app for security before launch, check a vibe-coded app for vulnerabilities, or review its security risks.
- **write-swift** · folder: `skills/software-development/write-swift`
  How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, task groups), protocols and generics (some vs any), API design, performance and ARC, Swift Testing, macros, and the modern language features agents don't know about yet. Use when writing, reviewing, or migrating Swift, or when a concurrency error, a hang, a data race, a retain cycle, or a performance problem needs fixing.

## skills/software-development/device-integrations

- **reverse-engineer-devices-and-apps** · folder: `skills/software-development/device-integrations/reverse-engineer-devices-and-apps`
  Find out how a real device or app talks before writing an integration for it, the way Andon wired a HomePod mini over AirPlay (pyatv in a small helper process) and a Philips Hue bridge (mDNS discovery, link-button pairing, a pinned certificate checked against Philips' root certificates, which were found with REA). Covers observing first, preferring documented and open-source paths, a tiny probe before any app code, a helper-process boundary, simulated devices behind the same interface, recorded replies for tests, confirming every command, what to verify on real hardware, and the legal and ethical line. Use when someone wants to control a smart-home device, speaker, light or appliance from their own app, asks "how does this device's app talk to it", wants to reverse engineer a protocol or integrate a device with no public API, or wants to read how a desktop app talks to its hardware.

## skills/wechat

- **wechat-cloudbase** · folder: `skills/wechat/wechat-cloudbase`
  Use when adding or changing WeChat Cloud Development (云开发 / CloudBase): wx.cloud calls, cloud functions, the cloud database, cloud storage, or WeChat Pay.
- **wechat-devtools** · folder: `skills/wechat/wechat-devtools`
  Use when the user is compiling, previewing, uploading or debugging in WeChat DevTools, when editing project.config.json or project.private.config.json, or when something works in the simulator but not on a phone.
- **wechat-devtools-automation** · folder: `skills/wechat/wechat-devtools-automation`
  Use when a session on the user's Mac should drive WeChat DevTools itself: open or compile the project, read console or network logs, take simulator screenshots, tap through pages, preview, upload, or operate cloud resources.
- **wechat-docs** · folder: `skills/wechat/wechat-docs`
  Use when a WeChat Mini Program, DevTools or Cloud Development question needs the official docs, or after learning a non-obvious WeChat finding worth keeping.
- **wechat-miniprogram** · folder: `skills/wechat/wechat-miniprogram`
  Use when writing, reviewing or debugging WeChat Mini Program code: pages, app.json, WXML, WXSS, custom components or wx.* API calls.
