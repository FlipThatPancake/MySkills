---
name: writing-skills
description: "Use before writing, editing or reviewing any skill or file in a skill's folder, including turning a workflow into a skill or editing project instructions that load one."
---

# Writing skills

A skill gives an agent what it would otherwise miss on a recurring job: domain knowledge, the user's preferences and decisions, required outputs, and traps no file or tool shows. The agent already plans, uses tools, checks its work, delegates and asks when stuck, so the skill leaves those to it. Every line loads each time and is followed literally, so a line that adds nothing still costs tokens and narrows the agent's choices.

A user's request is reason enough to write a skill. If the skill is your own idea, name the failure it fixes, or say you can't instead of writing it.

## What to write

- Goal: what the job is for and what done looks like, as a check the agent can verify ("every changed file named", not "understood"). Where done is a matter of taste, name what the result is held against, such as a reference page or image, since otherwise the agent decides alone when it is finished.
- Reasons: each rule with its reason in a clause, so the agent can judge cases the rule doesn't name.
- Knowledge: decisions, conventions, facts and traps the agent can't read from files or tools. A well-known term beats a sentence that describes it.
- Method: steps only where their order or completeness matters, and exact commands only where one sequence is safe. Elsewhere the agent's own plan usually beats a script, and phases or handoffs that existed because the work was slow by hand only add stops.
- Output: what a result must contain and keep consistent. The agent picks the layout, since hosts render differently. If a person or tool parses the result, give the exact format.
- Limits: a real time, token or spend limit, sized to the whole job, and whether to finish fast or use what is available. A limit too small for the job makes the agent stop and hand off work that nothing picks up.
- Blockers: on a long or unattended job, say where to record what stopped it, such as a missing file, a credential that fails or a tool that returns nothing, so a person sees it and the next revision has evidence.
- Examples: labelled as examples, so they show one case without narrowing the skill to it.
- Exceptions: each on its own "if" line. "X unless it matters" invites the agent to argue its way out.

## How to word it

- Write the wanted behavior at normal volume. Keep "never" for a hard guardrail and pair it with what to do instead. IMPORTANT, MUST, CRITICAL and "be extra careful" raise cost without raising care; the host's effort setting controls depth.
- Leave to the host: "think step by step", "double-check your work", a review after each step, required sub-agents or specialist roles, and fixed planning or test cycles. In Anthropic's tests these lines added cost and no accuracy.
- Keep lines short, and state the current rule only; git keeps the history.

## Description

The description decides whether the skill loads. List its triggers, most common first, in words a user would say. A summary of the steps there gets followed instead of the body. Firm trigger wording is fine here, since skills tend to load too rarely rather than too often.

## Package

- Focused skills: Read [focused-skills.md](references/focused-skills.md)
  when a skill captures one small fix, technique, or convention.
- Main file: the whole job, one topic per file. Link each resource from it with when to load it, never from another resource. Move edge-case detail into its own on-demand reference; a resource over 100 lines opens with a contents list.
- Support files: bundle a script, template or check when it makes a repeated or fragile part consistent, or holds a boundary the job must not cross. Keep its interface general, since a script that settles every case in advance caps what the agent can do. Ship it working, with its inputs, outputs and an actionable error.
- One place per fact: point to context that loads every session, such as project instructions or an index, rather than restating it. Related skills from one source become one skill with references.
- Self-contained: name another skill only if it is always installed alongside, as ship and propose-changes are, since the reader may have no other.
- Portable: the same folder works in Claude Code and ChatGPT/Codex. Read [platforms.md](references/platforms.md) when a skill uses a host-specific feature or a project loads it. [sources.md](references/sources.md) lists the guidance behind this skill.

## Revising a skill

Keep the user's preferences and expertise. When a failure repeats, find its cause, such as missing knowledge, an unclear goal or a missing tool, and fix that rather than adding another rule. Remove rules whose reason no longer holds, and re-check old rules when a new model arrives. When the output is thin rather than wrong, raise the host's effort before adding lines. A new model is also the time to retry what the last one couldn't do, with a clearer request and a way to check the result. In Claude Code, `/doctor prompt-audit` flags lines written for older models.

## Before showing a draft

Review the finished draft in a fresh agent, not as its author, with the host's skill-authoring and prompt-audit helpers where it has them (`skill-creator`, `/doctor prompt-audit`): an author reads past their own lines. Then answer these and propose.

- Would the agent do worse without each line?
- Does every rule carry its reason, and every exception its own "if" line?
- Is the method open wherever order doesn't matter?
- Does the description list only triggers?
- Is any fact stated twice, here or in always-loaded context?
- What did a real check establish? Match it to the change: a typo needs none; a new rule needs a case that shows the failure and one that checks it doesn't overreach; activation needs a real load from a natural request, since an agent saying it would load the skill is not a load. Report what was checked and what wasn't.
