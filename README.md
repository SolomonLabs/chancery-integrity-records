# Chancery deployment evidence

Public, append-only record of what was deployed, by whom, under what authority,
and how to check every claim independently.

This repository is **not** the source. It holds the evidence a release produced
and the tools to verify that evidence against live chain state. The source is at
https://github.com/SolomonLabs/chancery, and the deployed program is
reproducible from it.

Nothing here asks to be trusted. Every statement is either derivable or readable
from chain, and `tools/verify-deployment.mjs` checks the whole set in one pass.

## Deployments

| record | operation | release |
|---|---|---|
| [`DEP-00001`](builds/DEP-00001/DEP-00001_IND-index.md) | Initial deployment | `v1.0.0` |
| [`DEP-00002`](builds/DEP-00002/DEP-00002_IND-index.md) | Program upgrade | `chancery-v1.0.1` |

## Layout

```
docs/
  AUTHORITIES.md              current authority state
  INCIDENT_RESPONSE.md        how incidents are handled and disclosed
builds/
  <record>/
    <record>_IND-index.md      index for the retained record
    <record>_*                 record metadata, attestations and reports
    pdf/                       filing packet
    payload/                   retained evidence slice
incidents/
  <yyyy-mm-dd>-<slug>/
    disclosure.md             public account of an incident
    postmortem.md             after resolution, where subject matter allows
    evidence/                 raw material the disclosure cites
templates/
  incident-report.md          for researchers reporting to us
  incident-disclosure.md      for us disclosing to the public
  postmortem.md               after resolution
tools/
  verify-deployment.mjs       retained evidence vs deployed program
```

Each directory under `builds/` is a retained public slice of its finalized
deployment record, not the complete working directory used to produce it.

## Why a separate repository

The source repository's history is the source. This repository's history is the
deployment record, and the two change for different reasons and at different
times: a release cuts one entry here, while the source moves continuously.

Keeping them apart also means publishing evidence never touches the release
flow, so nothing here can invalidate a source revision or an attested build.

## What a release entry must contain

An entry is complete when a third party can, using only this repository and a
public RPC endpoint:

1. reproduce the deployed ELF from the named source revision;
2. confirm the deployed program hash equals the reproduced hash;
3. confirm the authorities arrangement on chain matches `docs/AUTHORITIES.md`;
4. verify every retained payload file against the finalized record manifest.

If any of the four cannot be done from what is published, the entry is
incomplete and says so, rather than omitting the gap.

## Verifying a release

```bash
node tools/verify-deployment.mjs \
    --rpc https://api.mainnet-beta.solana.com
```

The verifier selects the latest retained `DEP` record. When `--release`
names an older record, its retained evidence is still checked, but live RPC
checks use the latest record because finalized RPC data exposes current state,
not historical account state.

Reproducing the binary requires Docker and `solana-verify`:

```bash
solana-verify verify-from-repo --remote \
    --program-id <program-id> <source-repository-url> \
    --library-name chancery --commit-hash <source-revision> \
    -- --features embed-metadata
```

The source revision and SBF artifact hash are retained under
`builds/<record>/payload/release/`. The record manifest binds the retained
payload slice to the complete finalized record.

## Reporting a problem

Security contacts are in the source repository's 
`https://github.com/SolomonLabs/chancery/tree/main/SECURITY.md` and in the
program's on-chain `security` metadata. A demonstrated discrepancy between a
deployed program and a reproduction from the published source is in scope; use
`templates/incident-report.md`.
