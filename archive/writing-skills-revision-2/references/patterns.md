# Choosing the form of guidance

Choose the form that supplies missing task expertise with the least unnecessary constraint.

| Need | Useful form |
| --- | --- |
| A required part of the result is often omitted | Output template with a required slot |
| A domain decision depends on observable input | Conditional rule with a clear branch |
| Several methods can produce a good result | Outcome criteria and a recommended default, if useful |
| Order is necessary for correctness or the user's goal | Short procedure explaining the dependency |
| A repeated or fragile operation benefits from deterministic execution | Existing tool or a bundled helper |
| A stable implementation would otherwise be rebuilt each time | Reusable module or working starter |
| An objective requirement can be checked mechanically | Executable check with an explicit pass condition |
| Activation overlaps with a neighboring skill | Clearer description and relevant near-miss examples |

## Choose the body's structure

- Small behavior change: A short list of rules may be enough.
- Procedure: Organize by steps when their order matters.
- Conversation: Describe each turn, adaptation, waiting, and stopping.
- Router: Map observable conditions to the relevant destination.
- Reference: Organize the knowledge for lookup, with examples and disambiguation where useful.
- Tool integration: Describe interfaces, commands, states, prerequisites, and recovery.
- Review: Organize by criteria, evidence, severity, and the required verdict.
- Recipe: Lead with working material, then explain configuration, pitfalls, and checks.

Combine structures when the job needs them. Rename, merge, or omit sections to fit the task. These are examples to choose from, not required categories or headings.

## Compact instructions

Use labels that name the decision or property:

- Default: Start with the supplied evidence.
- Missing amount: Request it before calculating the total.
- Currency: Total each currency separately.
- Check: Every reported total traces to its input records.

Keep one instruction per item when the items can be followed independently. Explain connected reasoning in prose when splitting it would hide the dependency.

## Decision questions

Use a question where its answer changes the work:

- Which amounts are missing? Exclude incomplete records from totals and list them for review.
- Which parts must match between outputs? Put their shared values in one data source.
- Could this score improve while the result gets worse? Inspect the artifact alongside the metric.

Replace vague prompts such as "Have you thought carefully?" with a question about observable evidence.

## Examples

**Useful preference:** “Give one algebra step at a time and explain any shortcut.” This changes the teaching experience; generic encouragement to be helpful does not.

**Outcome instead of itinerary:** “Identify recurring pains and cite the supporting reviews” leaves the analysis method open. Require a fixed sequence only if a real dependency makes it necessary.

**Domain boundary:** “For an expense total, ask for a missing required amount rather than treating it as zero” explains a task-specific decision. Generic rules to ask clarifying questions add little when the host already supplies them.

**Preserve needed structure:** A required approval or laboratory sequence may be part of the job. Remove incidental tooling, not the requirement that gives the sequence its purpose.

## Helpers

- Reuse: Prefer a suitable existing tool or module.
- Bundle: Supply working code when it prevents repeated reconstruction or makes a fragile operation more reliable.
- Interface: Give inputs, outputs, prerequisites, side effects, and recovery behavior that the agent cannot infer.
- Integration: Show a minimal call and state what the agent does with its result.
- Configuration: Expose values that vary between projects as inputs.
- Failure: Return an actionable diagnostic and a nonzero exit status when an operation cannot complete.
- Measurement: A reporting tool may print a value without deciding whether it passes.
- Acceptance: A check must encode its pass condition and fail when that condition is unmet.

## Templates

- File: Supply a copyable template when a stable structure prevents omissions or repeated reconstruction.
- Fields: Mark required substitutions with `{{REQUIRED: field description}}`.
- Variations: Identify optional sections and the condition for including each.
- Facts: Use placeholders for claims that must come from the current task.
- Examples: Clearly separate illustrative content from the finished artifact.
- Completion: Check required sections, unresolved fields, and task-specific constraints before delivery.
- Simplicity: Keep a short formula inline when a separate file would add no useful reuse.

## Revising a rule

Separate discovery failures, missing domain knowledge, unclear requirements, unavailable capabilities, and faulty code. Repair the cause. Revisit old restrictions when host capabilities change; retain them when they still protect a user preference or an evidenced requirement.
