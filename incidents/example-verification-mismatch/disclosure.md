# Security disclosure - EXAMPLE (verification mismatch)

**This is a worked example, not an account of anything that happened.** It names
no real release, date, person, or report. Times are offsets from the report
(T+0), hashes are placeholders, and the scenario was chosen because it is the
kind of incident this repository exists to make survivable: a public
verification claim failing in public.

A real disclosure follows `templates/incident-disclosure.md` and reads like
this one in structure and in candour, with the placeholders replaced by the
specific, checkable facts.

---

## What happened

A researcher reports that `solana-verify verify-from-repo` does not reproduce
the deployed program hash for release `<release>`. The deployed hash is
`<deployed-hash>`; reproduction from the published source at the anchored
revision yields `<other-hash>`.

In this scenario the deployed program is fine. The defect is in the published
record: the build inputs in `source-provenance.json` recorded the container
image by tag rather than by digest, the tag later moved, and from then on any
reproduction used a different compiler than the one that produced the deployed
artifact.

That takes hours to establish. Until it is established, the honest position is
that a deployed program cannot be reproduced from published source, and the
disclosure treats it as such rather than pre-empting the conclusion.

## Impact

| | |
|---|---|
| Funds at risk | None |
| Funds lost | None |
| Affected parties | None directly. Anyone verifying the deployment during the window obtains a mismatch. |
| Window | From the tag move until the corrected record (days), externally visible; T+0 to T+4h under active investigation |
| Discovered by | External researcher (credited if they consent; never named without it) |

## Cause

The release step that writes the published build inputs accepted whatever image
reference the runbook passed, and the runbook passed a tag. Tags are mutable:
when the upstream image was rebuilt, the tag resolved to a different compiler,
and the published record silently stopped being sufficient to reproduce the
artifact - days before anyone noticed, and noticed by someone else.

The schema had permitted this: `base_image` was validated as a non-empty
string, so nothing rejected a tag.

## Response pattern

| offset | action |
|---|---|
| T+0 | Report received through the `SECURITY.md` channel |
| T+20m | Mismatch reproduced independently |
| T+35m | Deployed ELF confirmed byte-identical to the retained release artifact |
| T+2h | Moved tag identified by comparing image digests |
| T+3h30m | Deployed hash reproduced exactly using the original image digest |
| T+4h | Corrected record published |
| T+1d | Public disclosure |

**No pause, and here is the reasoning a real disclosure must show.** The
containment ladder starts at the narrowest effective scope. This is not a
settlement defect: the deployed program is the reviewed program, established at
T+35m against the retained artifact. Pausing would cost availability without
containing anything. The disclosure states plainly that the call was made while
the reproduction question was still open, and that if the retained-artifact
comparison had also mismatched, the correct response would have been an
immediate global pause.

## Current status

Resolved. The deployed program is unchanged and is the program that was
reviewed and released. The corrected `source-provenance.json` pins the image by
digest and reproduces exactly.

No action is required by anyone.

## What changes

- Source provenance rejects a `base_image` that is not digest-pinned
  (`@sha256:...`), so a tag cannot be recorded at all and this cannot recur
  through this path.
- The verification tool asserts digest-pinning explicitly, so a record with
  this defect fails loudly at publication rather than silently when someone
  tries to reproduce it years later.

A real disclosure also states what does **not** change, so the fix is not
oversold: detection additions would not have caught a tag that moved after a
correct publication if the pin were still mutable. Digest pinning is the fix;
everything else is detection.

## Verification

- Deployed program: `<program-id>`, hash `<deployed-hash>`, unchanged
  throughout.
- Corrected record: `builds/<release>/source-provenance.json`.
- Reproduce: the exact `solana-verify verify-from-repo` command from
  `builds/<release>/RELEASE.md`.

## Timeline to disclosure

Found by an external researcher; cause identified and fixed the same day;
published the following morning. Publication is not delayed for any reason
other than writing the account. The disclosure states how long the record was
insufficient before anyone noticed, because that number is the finding.

---

Questions to the contacts in 
`https://github.com/SolomonLabs/chancery/tree/main/SECURITY.md`.
