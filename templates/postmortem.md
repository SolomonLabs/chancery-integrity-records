# Postmortem - `<identifier>`

Internal record, published when the subject matter allows. Blameless: the aim is
to change the system, not to identify who typed the change.

---

## Summary

What happened, in three sentences.

## Detection

How it was found, and how long after it began. If it was found by an outsider
rather than by monitoring, that is the finding - record it here, not in a
footnote.

## Timeline

| time (UTC) | event |
|---|---|
| `<t>` | `<what happened>` |

Start at the change that introduced the problem, not at detection.

## Contributing factors

More than one, usually. Include the ones that are uncomfortable: a check that
existed but was disabled, a warning that was normalised, a rehearsal that was
skipped under time pressure.

## What worked

Controls that fired, evidence that was available when needed, tooling that
caught it. Worth recording - these are what to protect when the next round of
time pressure arrives.

## What did not

Controls that should have fired and did not, and why. Evidence that was missing.
Tooling that was unavailable, wrong, or ignored.

## Actions

| action | rationale | owner | due |
|---|---|---|---|
| `<what>` | `<why this addresses a contributing factor>` | `<who>` | `<when>` |

Every action names the contributing factor it addresses. An action that
addresses none is not an action, it is a wish.

## Recurrence

What now prevents this specific failure, and what still would not prevent the
general class of it.
