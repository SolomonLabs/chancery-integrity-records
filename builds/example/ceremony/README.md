# Ceremony evidence

The files in this directory are byte-identical copies of the checksum-bound
evidence the ceremony tooling writes under `.mainnet/` as each gate completes,
published here once the ceremony is final. The canonical retained record is the
sealed deployment batch (`DEP-<nnnnn>`), which binds all of these plus the
signed attestation and the PDF report; this directory exists so the evidence is
readable without unpacking the batch.

Copied per ceremony, in order of production:

```
preflight-evidence.json
inert-binary-deployment-approval.json
inert-binary-deployment-evidence.json
bootstrap-evidence.json
activation-preflight-evidence.json
activation-preparation-evidence.json
activation-approval.json
canary-approval.json
canary-execution-evidence.json
canary-independent-verification-evidence.json
authority-handoff-approval.json
programdata-handoff-approval.json
program-upgrade-authority-control-proof.json
multisig-finalization-evidence.json
final-deployment-evidence.json
```

`authorities.json` is the one file authored for this repository rather than
copied: a summary of the final on-chain authority arrangement, extracted from
the plan and the finalization evidence. `tools/verify-deployment.mjs` re-derives
every address in it and reads the multisig state from chain, so a wrong value
here is a finding, not something a reader has to trust.
