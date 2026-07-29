# Security report

For researchers reporting to us. Send to the contacts in 
`https://github.com/SolomonLabs/chancery/tree/main/SECURITY.md` or the
program's on-chain `security` metadata. Nothing below is mandatory - a partial
report is better than a delayed one - but each field shortens the time to a
decision.

---

**Reporter**  How you would like to be contacted, and whether you want credit.

**Date observed (UTC)**

**Component**  Program instruction, ceremony script, evidence artifact, build
reproducibility, or off-chain surface.

**Program / account addresses**  Include the cluster.

---

## Summary

One or two sentences: what is wrong, and what it lets someone do.

## Impact

What an attacker gains. Be concrete about the ceiling: funds at risk, authority
gained, availability lost, or information disclosed. If the impact is bounded by
a limit, timelock, or threshold, say which - it changes the response, and an
honest bound is more useful than an inflated one.

## Reproduction

Steps, transaction signatures, or a test case. For an on-chain issue, a devnet
or localnet reproduction is ideal; a mainnet signature is acceptable if the
observation was passive.

## Preconditions

What an attacker must already have: a specific authority, a particular asset
state, a timing window, a compromised key.

## Suggested remediation

Optional. Helpful, but the analysis above matters more.

## Disclosure preference

Whether you intend to publish, and on what timeline. State it plainly; we would
rather coordinate than be surprised, and we will not ask you to stay silent
indefinitely.

---

## What happens next

We acknowledge receipt. We assess severity and reproduce. We tell you what we
found, whether we agree with your severity, and what we intend to do.

If we disagree with your assessment we will say so and explain why, rather than
quietly downgrading it.

Bounties, credit, and remediation timelines are discretionary unless separately
agreed in writing. Submitting a report creates no obligation on either side
beyond that.
