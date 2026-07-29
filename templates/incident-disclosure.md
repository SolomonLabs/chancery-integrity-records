# Security disclosure - `<identifier>`

Published `<date>`. Status: `<investigating | mitigated | resolved>`.

---

## What happened

Plain description. No euphemism: if funds were at risk, say funds were at risk.
If they were not, say that too, and say how you know.

## Impact

| | |
|---|---|
| Funds at risk | `<amount, or none>` |
| Funds lost | `<amount, or none>` |
| Affected parties | `<who>` |
| Window | `<from>` to `<to>` UTC |
| Discovered by | `<internal / researcher name or anonymous>` |

If the number is not yet known, say it is not yet known and when you expect to
know. Do not publish a reassuring estimate you cannot support.

## Cause

The actual defect. Not "an issue was identified" - the mechanism, in enough
detail that a reader can judge whether the fix addresses it.

## What we did

| time (UTC) | action |
|---|---|
| `<t>` | `<detected / paused / patched / verified>` |

Include the pause if there was one, and what it cost users.

## Current status

What is running, what is not, what a user should do - if anything.

## What changes

Not just the patch: what stops this class of problem recurring. If nothing does,
say so.

## Verification

How a reader can confirm this account independently - transaction signatures,
the new deployed program hash, the release entry in this repository.

## Timeline to disclosure

When it was found, when it was fixed, when this was published, and why the gap
was what it was. If disclosure was delayed to protect users, say so and say for
how long.

---

Questions to the contacts in 
`https://github.com/SolomonLabs/chancery/tree/main/SECURITY.md`.
