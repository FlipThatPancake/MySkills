---
name: assignment-tiers
description: "Use when a Hermes agent hands work to another Hermes profile or subagent, and when reviewing what one handed back."
---

# Assignment tiers

Cost is a routing decision made per assignment, before it is sent. Pick a tier, state it, and let the tier set the profile and model, the time budget, and the evidence you accept back.

## Choose the tier

- **Deep/Complex** if any of these hold: the answer needs judgment or design; the work spans several files or systems; the task is ambiguous; it touches security, money, data loss, or anything external or irreversible; or a wrong answer would be costly to find later.
- **Fast/Cheap** if the task is a lookup, a mechanical or single-file edit, a summary of something small, or anything one command or one cited line can confirm.
- If unsure and the work is reversible, send Fast/Cheap with the escalation rule below. If unsure and it is not reversible, send Deep/Complex.
- Split mixed work: send the mechanical parts Fast/Cheap and the judgment part Deep/Complex, each as its own assignment.

## Tier table

This table is the only place routing is defined. Change a profile or model here and nowhere else.

| | Fast/Cheap | Deep/Complex |
| --- | --- | --- |
| Route | `delegate_task` (children run the `delegation.model` set in the main profile) | `message_agent` to the `deep` profile |
| Model | `claude-haiku-5-5` | `claude-sonnet-5-5` |
| Time budget | 5 minutes, about 10 tool calls | 30 minutes |
| Acceptable evidence | The result plus one proof the main agent can re-check in seconds: a `path:line`, a quoted excerpt, or one command's output. | The result plus the commands run and their real output, the files changed, what was ruled out, and one check that does not rely on the agent's own claim, such as a test run or a second source. |
| Not acceptable | "Done" with no pointer. | A summary without command output, or a pass the agent only asserts. |

Hermes allows one `delegation.model`, so `delegate_task` can't pick a model per assignment. Send Deep/Complex work only through the `deep` profile, never through `delegate_task`.
If the `deep` profile doesn't exist, say so and ask the user before substituting another.

## Write the assignment

Open every assignment with a first line `Tier: Fast/Cheap` or `Tier: Deep/Complex`. Then give the goal, the inputs, and the evidence the table requires for that tier. An assignment with no tier line is not sent.

## Escalate, don't grind

- A Fast/Cheap agent that hits its budget, finds the task needs judgment, or cannot produce its evidence stops and replies `Needs Deep/Complex` with what it learned. The main agent re-sends as Deep/Complex with that context.
- A Deep/Complex agent that overruns its budget reports where it is and what remains; the main agent decides whether to extend.

## Accept the result

Check the returned evidence against the tier's row before relying on it. If it falls short, send it back with the missing item named. Never raise the tier just to fix thin evidence; ask for the evidence first.
