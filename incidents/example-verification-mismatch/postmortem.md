# Postmortem - EXAMPLE (verification mismatch)

**This is a worked example, not an account of anything that happened.** Dates
are offsets (T-N before the report, T+N after), and no real tooling, release,
or person is described. It exists to settle what a postmortem here must contain
and the register it is written in.

Blameless. The aim is to change the system, not to identify who typed the
change.

---

## Summary

A published release record pinned its reproducible-build container by tag
rather than by digest. The tag moved some days later, after which the deployed
program could no longer be reproduced from the published record. An external
researcher found it; the publisher did not.

## Detection

Found externally, days after the record became insufficient.

**In this scenario, that is the primary finding.** Records are published so
third parties can verify them, and the first time anyone verified this one, it
failed. Nothing reproduced published records after publication, so a record
that decayed after being written was invisible by construction - the days-long
figure is a lower bound on how long it would have gone unnoticed, because no
mechanism would have found it at all.

## Timeline

| offset | event |
|---|---|
| T-6w | Release step written; `base_image` accepts any non-empty string |
| T-1w | Release cut; runbook passes the image by tag |
| T-4d | Upstream image rebuilt; the tag now resolves to a different compiler |
| T+0 | External report received |
| T+35m | Deployed ELF confirmed identical to the retained release artifact |
| T+3h30m | Deployed hash reproduced exactly using the original digest |
| T+4h | Corrected record published |

The gap that matters runs from the release to the report: days during which
the published record was wrong or about to become wrong, and nothing that ran
would have said so.

## Contributing factors

- **The schema permitted it.** `base_image` was validated as a non-empty
  string. Tag-versus-digest is exactly the distinction the field exists to
  make, and the validator did not make it. A constraint that lives only in
  documentation is not a constraint.
- **The runbook passed a tag because the tag was what the tool printed.**
  `solana-verify` reports the image it selected by tag. Copying what the tool
  printed was the obvious action, and it was wrong. The path of least
  resistance produced the defect.
- **No post-publication verification.** The tool that checks a record against
  chain ran before publishing and never again. Records were treated as
  write-once artifacts when they are claims that can decay.
- **The mutability of tags was known and written down.** Knowing it was not
  sufficient; nothing enforced it.

## What worked

- The retained release artifact established within 35 minutes that the
  deployed program was the reviewed program. Without it the honest position
  would have been "unknown" for far longer, and the containment decision would
  have been different.
- The `SECURITY.md` reporting channel: the report reached someone who could
  act on it in under twenty minutes.
- The containment ladder gave a clear answer to whether to pause. The scope
  was a record defect, not a settlement defect, so the answer was no - and the
  reasoning was defensible at the time rather than retrospectively.

## What did not

- No detection. See above; this is the finding.
- Disclosure landed roughly a day after an outsider knew, mostly because the
  decision not to pause needed to be written up honestly rather than asserted.
  Time well spent, and still worth stating plainly.

## Actions

A real postmortem assigns an owner and a date to every row; the example keeps
the rationale column, which is the part that must survive contact with a real
incident.

| action | rationale |
|---|---|
| Reject a non-digest `base_image` in source provenance | Moves the constraint from documentation into code |
| Cross-check every published copy of the digest at build time | A wrong pin fails the build, not a reader |
| Assert digest-pinning in `verify-deployment.mjs` | The same constraint at the reading end |
| Re-verify every published release record on a schedule | The detection gap: records decay, so re-check them |
| Note in the runbook that the tool prints a tag and the digest must be resolved | The path-of-least-resistance factor |

## Recurrence

The specific failure - a tag-pinned image in a published record - cannot recur
once source provenance rejects it, with two independent checks behind the
rejection.

The general class - **a published record that is correct when written and
decays afterwards** - is only partly addressed. Scheduled re-verification
catches decay after the fact, on whatever interval is chosen. Nothing makes a
published record immune to a dependency changing underneath it. Digest pinning
removes one such dependency; it does not remove the category.
