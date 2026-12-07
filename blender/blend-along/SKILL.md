---
name: blend-along
description: Use when the user asks to work in Blender to plan, build, revise, inspect, or troubleshoot a scene, object, or script.
---

# Blend Along

Use [Ahuja](references/ahuja.md) for editing and viewing the open scene. If you cannot reach it, tell the user and pause the build.

For revisions, continue from the open scene, including the user's edits. Keep a rebuildable script when requested.

Use [a separate Blender instance](references/blender-cli.md) when a job needs one, for example to retrieve or model an asset independently, run an isolated test, or render in parallel. Assemble and check separately built assets in the open scene. Treat a test or render as evidence about the input it used.

When a build decision needs the user’s judgment, recommend a method and the smallest preview that will settle the choice.

Before an expensive or repeated change, test one representative part to the level of finish the decision requires.

For a substantial revision, establish what may change, what to preserve, and how to judge the result.

Keep the last accepted version recoverable during long or risky edits.

## Production workflow

Use this workflow by default for new builds. Skip, combine, repeat or reorder stages as appropriate. Each stage can also be used independently.

1. [Concept exploration](references/concept-and-references.md)
2. [Reference preparation](references/concept-and-references.md)
3. [Asset decomposition](references/asset-decomposition.md)
4. [Structured specification](references/asset-decomposition.md)
5. [Pre-build validation](references/assembly-fit.md)
6. [Construction](references/asset-decomposition.md)
7. [Independent evaluation](references/visual-review.md)
8. [Iterative refinement](references/visual-review.md)

## Choose a guide when its decision arises

| When | Open |
| --- | --- |
| Shape or proportions appear wrong against a reference image | [Match shape to a reference](references/match-shape-to-reference.md). |
| Validating component specifications or fitting parts in an assembly | [Fit parts in an assembly](references/assembly-fit.md). |
| Revising an existing lighting setup or comparing lighting variants | [Revise lighting](references/lighting-revisions.md). |
| Planning a multi-stage deliverable or choosing how to perform a production technique | [EL4CTEO recipe catalog](references/el4cteo.md). Look for a matching playbook during planning, or open the specialist guide when choosing the technique. |
| Writing or debugging Blender Python | [Blender Python](references/blender-python.md). |
| Discovering an API, checking exact usage, reading the manual, diagnosing file dependencies, or showing the user a location in Blender's interface | [Blender Lab](references/blender-lab.md). |
| Connecting through the Higgsfield Bridge | [Higgsfield](references/higgsfield.md). |
| Matching a silhouette to a reference, fitting a camera from known points, or measuring gaps between attached parts across poses | [Blender Agent Studio](references/agent-studio.md). |
| Shots share staging or timing, or an assembly needs animation | [Shot sequences](references/shot-sequences.md). |
| Rendered shots need passes, masks, or downstream effects | [Compositing handoff](references/compositing-handoff.md). |
| The requested result must work in a browser or another real-time viewer | [Real-time handoff](references/realtime-handoff.md). |

Verify the requested result. Use a measurement for an exact edit, the intended view for appearance, and a short clip or relevant frames for motion. Reuse evidence that answers the question. Say what remains unverified.

For Astra Test setup, consult BLENDER_AGENT_INSTRUCTIONS.md when present.
