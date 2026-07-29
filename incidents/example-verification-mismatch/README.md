# EXAMPLE - not a real incident

Everything in this directory is a worked example. It exists so the structure,
the level of detail, and the standard of candour are settled before they are
needed under pressure, rather than being invented during one.

It is deliberately written in a schematic register - offsets instead of dates,
placeholders instead of hashes, no named tooling or people - so it cannot be
mistaken for, quoted as, or indexed as an account of a real event. A real
record is the opposite: specific, dated, and checkable in every claim.

The scenario is deliberately unflattering: a reproducible-build mismatch
reported by an outsider, caused by the publisher's own pipeline, where the
honest answer to "were funds at risk" is "no, but that took four hours to
prove."

Directory layout for a real incident:

```
incidents/<yyyy-mm-dd>-<short-slug>/
  disclosure.md      public account, from templates/incident-disclosure.md
  postmortem.md      after resolution, from templates/postmortem.md
  evidence/          signatures, hashes, readbacks cited by the disclosure
```

Delete this directory once a real incident record exists.
