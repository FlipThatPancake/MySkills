---
name: writing-skills
description: "Use before writing, editing or reviewing any skill or file in a skill's folder, including turning a workflow into a skill or editing project instructions that load one."
---

# Writing skills

Add the task-specific expertise, user preferences, and constraints that improve results beyond the host agent's existing capabilities. Prefer its existing planning, tool use, approval, validation, and installation behavior when sufficient; add a procedure in those areas only when the task requires something different.

## Decide what the skill adds

Ground the skill in the user's goal, domain expertise, examples, or observed failures. Identify what the agent would otherwise miss; do not require a failure or a formal intake process before a useful skill can be written.

A user's request for the skill is enough grounding. If the idea is your own and you can name no failure it fixes, say so instead of writing it.

For each proposed instruction, consider:

- Does the current host already provide this behavior? If so, omit it. If a task-specific difference matters, state only that difference.
- Is it already stated in context loaded every session, such as project instructions or an index? If so, point to it instead of restating it.
- Is this a durable preference, domain decision, required output, or known failure the skill needs to address?
- Would stating the goal, its reason and what done looks like leave useful freedom? Prescribe the method only when its order or completeness matters for correctness or a stated preference.

A domain workflow can be valuable: one algebra step at a time may be essential to a teaching skill. Generic mandates to plan, think step by step, inspect files, use particular tools, delegate, review each step, double-check, or run a fixed test cycle usually belong to the host; hosts do these unprompted, so a mandate adds cost without better results. Judge the need in context rather than banning workflows or assuming every host has the same capabilities.

## Write useful guidance

- Give the skill one recognizable job. Its description should identify the capability and activation boundary; the body should supply the missing expertise.
- In a description, list each trigger once, most common first. Never summarize the steps, because an agent that reads a summary follows it and skips the body.
- State domain decisions, preferences, and required outputs concretely. Use conditional rules for meaningful branches, and examples where they resolve ambiguity.
- State the wanted behavior. Use "never" or "don't" only for a hard guardrail, and pair it with what to do instead.
- Emphasis: Write each rule at normal volume. IMPORTANT, MUST, CRITICAL or "be extra careful" raises cost without raising care; the host's effort setting controls depth.
- Give an exception its own "if" line. "X unless it matters" invites the agent to argue its way out.
- Match strictness to the consequence of getting that part wrong. Keep exact steps or schemas when necessary; leave judgment where several methods work.
- Done: State the finished result as a check the agent can verify ("every changed file named", not "understood"). Put a check inside a step only where a later step depends on it.
- Limits: If the task has a real time, token or spend limit, state it, size it to the work, and say whether to finish fast or use what is available.
- Structure: Prefer `label: instruction` for independent rules, tables for comparisons, and numbered steps when order matters.
- Prose: Use short paragraphs to explain a mechanism, dependency, or tradeoff.
- Precision: Preserve conditions, exceptions, units, and required outputs when shortening.
- Editing: Keep terms consistent and remove generic advice, duplication, and rules whose reason no longer applies.
- Rationale: Give each rule its reason in a clause, so the agent can judge cases the rule doesn't name.
- Decision questions: Ask what the agent needs to notice, then state how the answer changes its action. Keep the questions internal. If an answer belongs in the requested output, include it there.
- Organization: Choose the body's structure from the skill's job, using the patterns reference when useful.
- Sections: Include only sections that carry useful instructions or knowledge.
- Revision: Preserve an existing structure when it serves the task well.
- Prefer a well-known term over a sentence that describes it. Leave out what a file or command already shows; write the convention or trap that no file shows.
- Keep reusable knowledge separate from incidental project names, helpers, and paths. Preserve dependencies the task genuinely requires and identify their prerequisites.
- When improving an existing skill, preserve useful user preferences and expertise. Treat repeated failure as a reason to examine the cause, not automatically to add another prohibition.

## Keep the package small and portable

- Support: Identify where reusable code, executable checks, or output templates would improve consistency, then supply the useful ones.
- Delivery: Include the useful support files in the package rather than merely suggesting that a future agent write them.
- Scope: Respect task-specific limits on scaffolding, testing, and throwaway work.
- A small textual correction needs only the verification appropriate to that correction.
- Resources: Link each resource from the main file with a clear reason to load or run it, never from another resource.
- Length: A resource over 100 lines opens with a contents list.
- Ownership: Keep each rule in one authoritative place.

Separate the shared procedure from host-specific metadata and capabilities. Do not require one host's tools or assume a portable folder guarantees identical execution. Keep sibling project instructions as a loader for the canonical skill rather than another copy of its workflow.

## Judge whether it helps

Use the host's existing authoring and verification facilities where suitable, such as Claude Code's `/doctor prompt-audit` for patterns written for older models. Add evaluation for a specific uncertainty: activation, behavior, output quality, portability, or regression. Match the effort to the claim and change rather than requiring the same test process for every skill.

When assessing benefit, compare representative outcomes with the previous version or the host's existing behavior where feasible. Check for useful improvements as well as added work, lost flexibility, and unnecessary constraints. A successful example alone does not establish superiority or cross-host reliability.

## Supporting references

Read only what the task needs:

- [patterns.md](references/patterns.md): choosing instruction structures, decision questions, reusable code, and templates.
- [evaluation.md](references/evaluation.md): testing bundled helpers and deciding whether the skill improves outcomes.
- [platforms.md](references/platforms.md): when the skill must run on more than one host, or a project loads it.
- [sources.md](references/sources.md): official guidance behind these choices; recheck changing platform details when implementation depends on them.
- [check_placeholders.py](scripts/check_placeholders.py): after filling a template that uses the required-field convention, run `python3 <skill>/scripts/check_placeholders.py OUTPUT [OUTPUT ...]`.
  The checker needs Python 3, changes no files, and checks only unfinished required fields.
- [test_check_placeholders.py](tests/test_check_placeholders.py): after changing the checker, run `python3 -m unittest discover -s <skill>/tests -p 'test_*.py'`.

## Before showing a draft

- Does the description list only triggers, most common first?
- Does every line add something the host or always-loaded context lacks?
- Does each rule say what to do, with any exception on its own "if" line?
- Did I read each reference whose case applies?
- What must stay consistent across runs? Supply the appropriate code, template, or check.
- What still needs judgment? Identify the evidence the reviewer should inspect.
- What did the checks actually establish? Report that result and leave untested claims explicit.
