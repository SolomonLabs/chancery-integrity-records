# Incident response and disclosure

How incidents involving the Chancery program are contained, recorded, and
published.

This document describes what a reader of this repository can expect. The
operating procedure itself is in the source repository's policy series - 
`https://github.com/SolomonLabs/chancery/tree/main/docs/policy/04_PAUSE_AND_INCIDENT_RESPONSE.md`
 - and the program's containment mechanics are described there in full.
What follows is the disclosure side: what gets published, when, and to what
standard.

---

## Reporting

Security contacts are in the source repository's 
`https://github.com/SolomonLabs/chancery/SECURITY.md` and in the
program's on-chain `security` metadata, which is readable from the deployed
program without trusting any website.

Use `templates/incident-report.md`. Nothing in it is mandatory - a partial
report is better than a delayed one - but each field shortens the time to a
decision.

In scope, and worth stating explicitly because this repository exists to make it
checkable: **a demonstrated discrepancy between the deployed program and a
reproduction from the published source at the anchored revision.** If
`solana-verify verify-from-repo` does not reproduce the deployed hash, that is a
finding, and it does not matter whether the cause turns out to be malice or a
broken pipeline.

Submitting a report creates no obligation on either side beyond an
acknowledgement and an honest assessment. Bounties, credit, and remediation
timelines are discretionary unless separately agreed in writing.

---

## What containment looks like from outside

Containment starts at the narrowest effective scope and escalates only as far as
necessary: counterparty, then executor, then pathway, then asset, then
destination, then account freeze, then a global settlement pause, then a global
economic-execution pause.

Every transition emits `PauseStateChange` evidence recording the authority that
executed it, the authority that opened the episode, the previous and resulting
pause bits, and the expiry. **This means a reader can reconstruct what was
contained, when, and by whom from chain alone**, without access to any internal
log and without taking a published account on trust.

Two asymmetries are deliberate and worth knowing when reading an incident
record:

- Restriction is fast and relaxation is slow. Emergency authority can add pause
  restrictions immediately but cannot clear them, shorten an expiry, or replace
  active pause metadata. Recovery requires operations or governance.
- A global pause halts economic execution - mint, redeem, reserve outflow,
  migration - and deliberately does **not** halt policy administration or
  account thaw. A pause that blocked its own containment or left a wrongly
  frozen account unreleasable would be self-defeating.

So a global pause in an incident record does not mean the system is frozen for
forensics. It means economic execution stopped. If administration itself had to
stop, that is a separate and more serious step, and the record will say so.

---

## What is published

| artifact | when | template |
|---|---|---|
| Disclosure | on containment, or when a report is resolved | `templates/incident-disclosure.md` |
| Postmortem | after resolution, where subject matter allows | `templates/postmortem.md` |

Published under `incidents/<identifier>/` in this repository, alongside the
release entry for the affected deployment.

### The standard a disclosure is held to

**No euphemism.** If funds were at risk, the disclosure says funds were at risk.
If they were not, it says so and says how that is known.

**Unknowns are published as unknown.** Where a figure is not yet established, it
is published as not yet established with the date it is expected - not as a
reassuring estimate that cannot be supported. An estimate that later moves in
the wrong direction costs more credibility than an admission of ignorance.

**Reconcilable against chain.** Every disclosure carries the means to check it:
transaction signatures, the deployed program hash, and the release entry. Because
containment emits evidence for every transition, a reader can compare the
published account against chain directly. **A disclosure that cannot be
reconciled with chain is a defect in the disclosure**, and is corrected rather
than defended.

**The timeline is part of the record.** When the issue was found, when it was
fixed, when this was published, and why any gap was what it was. Where
publication was delayed to protect users, the delay and its length are stated
rather than omitted.

### The standard a postmortem is held to

Blameless: the aim is to change the system, not to identify who typed the
change.

Contributing factors include the uncomfortable ones - a check that existed but
was disabled, a warning that had been normalised, a rehearsal skipped under time
pressure. A postmortem listing only the proximate cause has not been written
properly.

What worked is recorded as well as what did not. Controls that fired and
evidence that was available when needed are what to protect when the next round
of time pressure arrives.

If an incident was found by an outsider rather than by monitoring, that is
recorded as the finding it is, not as a footnote.

Every action names the contributing factor it addresses. An action that
addresses none is not an action.

---

## Verification is not dependent on us

This repository exists so that verification does not require trusting the party
that performed the release, or the machine it ran on.

```bash
node tools/verify-deployment.mjs --rpc <url> --release builds/<release>/
```

That reproduces every derivation and compares the published record against live
chain state. It recomputes addresses rather than reading them from the evidence,
so a wrong address in a published record is a finding rather than something the
tool repeats back.

Where this repository and chain disagree, chain is authoritative and the
published record is wrong.
